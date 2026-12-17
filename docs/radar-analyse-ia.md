# Radar : analyse des annonces par Claude (procédure)

Décision du propriétaire (04/10/2026, journal des décisions) : l'analyse IA des
annonces est faite par **Claude dans une session Claude Code**, gratuitement
(abonnement du propriétaire), sans clé API payante. Le propriétaire déclenche
l'analyse en écrivant **« go »** ; ce « go » vaut validation humaine au sens du
cahier §13.5. Claude publie ensuite et rend compte de ce qui a été mis en ligne.

## Passage automatique quotidien (cahier §13.2)

- Supabase `pg_cron` appelle `public.radar_daily_tick()` toutes les 2 minutes.
  Chaque jour (à partir de minuit, heure du Maroc), la fonction enchaîne via
  `pg_net` : scan des 3 listes emploi-public (`stat=service_etat`, `collec`,
  `etab_publics`, avec reprise `from=` pour les listes longues), puis
  `fetch-docs?limit=4` jusqu'à ce qu'il ne reste rien à préparer. État et
  journal : table `radar_daily_state` (visible dans le tableau de bord admin).
- Authentification du robot : clé `radar_robot_key` (en base uniquement),
  transmise en `?key=` et vérifiée par les RLS via l'en-tête `x-radar-key`.
  Le robot n'accède qu'à `radar_candidates`, `radar_documents`, `radar_runs`.
- Rien n'est publié automatiquement : la publication reste sur « go ».

## Flux

1. **Scan** (admin → Radar → « Scanner ») : `api/radar/scrape-live.ts` stocke les
   annonces dans `radar_candidates` (statut `pending_review`).
2. **Préparation** (automatique après le scan, ou bouton « Préparer pour
   l'analyse ») : `api/radar/fetch-docs.ts` — exécuté sur Vercel, qui a accès aux
   sites sources — ouvre chaque annonce et stocke dans `radar_documents` :
   - `kind = 'page'` : texte lisible de l'annonce (`text_content`) et HTML brut
     de la page (`raw_html`, ≤ 400 Ko) pour vérifier l'extraction ;
   - `kind = 'image' | 'pdf'` : fichier de l'arrêté en base64 (`content_b64`),
     avec `sha256`, `mime`, `size_bytes` (fichiers > 3 Mo : lien seul, `fetch_error`).
   L'annonce passe en `analysis_status = 'a_analyser'`.
   - Sites qui bloquent la lecture automatique (dreamjob : page, API WordPress
     et flux RSS refusés ou sans l'arrêté) : l'annonce reste en `erreur` /
     `a_verifier`. L'admin ouvre l'annonce, enregistre l'image ou le PDF de
     l'arrêté et le joint dans Admin → Radar & revue → « Arrêtés à joindre »
     (document `url = ajout-admin://…`, image recompressée en JPEG ≤ 3 Mo).
     L'annonce passe alors en `a_analyser`. Aucun contournement de blocage.
   - Dans Admin → « À traiter », l'admin a aussi, sur chaque annonce :
     - **Rejeter** : `analysis_status = 'rejete'`, `review_notes` daté
       (« Rejeté par l'admin depuis « À traiter » … »). Rien à faire pour Claude.
     - **Écrire à Claude** : consigne libre enregistrée dans
       `analysis.consigne_admin = {texte, date}` ; l'annonce passe en
       `a_analyser`. À l'analyse suivante, Claude lit la consigne et l'applique
       (publier, rejeter, vérifier une date…) en respectant les règles
       ci-dessous (jamais inventer : une consigne ne remplace pas une source
       officielle pour les champs à extraire). Si la consigne ne suffit pas,
       l'annonce revient en `a_verifier` avec un `a_traiter` qui dit pourquoi.
3. **« go » du propriétaire** → Claude applique la procédure ci-dessous.

## Procédure Claude (à suivre à la lettre)

### Lire

```sql
select c.id, c.title_original, c.source_url, c.administration_name, c.deadline_date, c.positions,
       d.id doc_id, d.kind, d.url, d.mime, d.size_bytes, d.fetch_error, left(d.text_content, 4000) texte
from radar_candidates c left join radar_documents d on d.candidate_id = c.id
where c.analysis_status = 'a_analyser' order by c.created_at, d.kind;
```

Fichiers : `select content_b64 from radar_documents where id = '<doc_id>'`, puis
décoder le base64 dans le scratchpad (`base64 -d > fichier.jpg|pdf`) et lire le
fichier (images et PDF sont lisibles directement).

### Extraire (règles absolues — cahier §0, §13.4, CLAUDE.md « ne jamais inventer »)

- Uniquement ce qui est **écrit** dans le texte ou l'arrêté. Rien de déduit.
- Case illisible (tampon, flou, coupure) → valeur `null` + `note` (« nombre
  illisible (tampon) »), jamais un chiffre deviné.
- Dates : jour local marocain, format ISO `YYYY-MM-DD`.
- Chaque poste : `province`, `category`, `diploma`, `specialty`, `count`,
  `source_ref` (« arrêté p.1, ligne 4 »).
- Garder « ou autre domaine connexe » tel quel (le Smart Match le classe « à vérifier »).

### Décider

- **Publier** si : organisme identifié, intitulé lu, source officielle confirmée
  (lien officiel dans l'annonce, ou arrêté signé/tamponné de l'organisme lisible
  dans les fichiers), et pas de doublon (`contests.source_url`, référence, même
  organisme + même intitulé + même date limite).
- Sinon `analysis_status = 'a_verifier'` avec la raison dans `analysis.raison`.
- Annonce hors sujet (formation privée, stage, emploi non public) → `rejete`.

### Annonces alwadifa-maroc.com (source de secours, depuis le 17/12/2026)

emploi-public.ma refuse les IP cloud depuis le 29/11/2026. En attendant le relais
(PC au Maroc), `robot.mjs secours` lit alwadifa-maroc.com (source **secondaire**).
Ces annonces sont publiées en « page seule » (`sha = "page"`), à partir du texte
de la page uniquement, sans rien inventer :
- `source_url` = page alwadifa (unique par annonce ; `#2`, `#3`… quand une page
  regroupe plusieurs concours), `code` = `ALW-<id>` ; le lien officiel de dépôt
  cité dans l'annonce va dans `apply_url` ;
- `note_dates` = « Source : alwadifa-maroc.com (source secondaire…) — vérifier
  l'arrêté officiel avant de candidater » (fin du résumé) ;
- doublon (même organisme + même date limite déjà publié) → `rejete`.

### Publier (dans une transaction)

1. `administrations` : réutiliser par nom ; sinon créer (`slug`, `name_fr`, `name_ar` si lu).
2. `contests` : `slug` unique (intitulé translittéré + suffixe 6 hex),
   `title_original`, `title_fr`, `title_ar` si lu, `status = 'publie'`,
   `source_url` (officielle de préférence), `source_org`, `publication_date`,
   `deadline_date`, `exam_date`, `positions` (total lu), `diploma_fr`, `region_fr`,
   `grade_fr`, `reference`, `summary_fr` (résumé factuel, sans ajout),
   `published_at = now()`, `verified_at = now()`.
3. `contest_positions` : une ligne par poste lu (ordre = `position`).
4. `contest_criteria` : diplômes et spécialités distincts, `source_page`,
   `source_excerpt`, `verification_state = 'a_verifier'`.
   **Spécialité obligatoire (Smart Match)** : chaque concours publié a au moins
   un critère `specialite`, et chaque poste sa `specialty` quand l'avis la donne.
   Dans l'ordre :
   - spécialité écrite dans l'avis (tableau, article, fiche de poste) ;
   - sinon, domaine écrit dans le diplôme demandé (« Bac+3 minimum en gestion »
     → « Gestion ») ;
   - sinon, si l'avis n'impose aucune spécialité (« Licence ou équivalent ») :
     « Toutes spécialités (aucune spécialité exigée par l'avis) » ;
   - sinon, métier de l'intitulé du poste (« Technicien en génie civil » →
     « Génie civil »), avec `verification_state = 'a_verifier'` et la source
     « intitulé du poste ».
   Jamais « Spécialités mentionnées dans l'arrêté » : sans aucune de ces quatre
   sources, laisser vide et le dire dans le rapport.
5. `radar_candidates` : `status = 'imported'`, `imported_contest_id`,
   `analysis_status = 'publie'`, `analysis` (JSON de l'extraction + sources),
   `analyzed_at = now()`.

### Rendre compte

Liste des concours publiés (lien `/concours/<slug>`), des annonces « à vérifier »
avec la raison, des rejets, et de chaque champ laissé vide (illisible).
