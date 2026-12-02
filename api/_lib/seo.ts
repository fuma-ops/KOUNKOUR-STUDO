// Rendu HTML serveur des pages publiques (cahier des charges §15) :
// contenu essentiel dans le HTML initial, titre/description uniques,
// canonical, hreflang FR/AR, Open Graph, JSON-LD exact, sitemap et robots.
// Uniquement des données réelles lues dans Supabase (RLS publique) ; un champ
// absent n'est jamais inventé, il est simplement omis.

import { adsAllowed } from '../../src/lib/adsPolicy.ts';
import { splitSummary, summaryItems } from '../../src/utils/contestSummary.ts';
import { contestTips } from '../../src/utils/contestTips.ts';
import { legalDoc, LEGAL_PATH, type LegalKind } from '../../src/content/legal.ts';
import { GUIDES, GUIDES_PATH, guidePath, findGuide, guideText } from '../../src/content/guides.ts';
import { prepFolderSlugsFor } from '../../src/utils/prepMatch.ts';
import {
  HUB_INDEX,
  HUB_INDEX_LABEL,
  HUB_KINDS,
  HUB_SHORT_LABEL,
  buildHubs,
  hubDate,
  hubIndexView,
  hubIndexable,
  hubLinksOf,
  hubPath,
  hubPrepSlugs,
  hubShortTitle,
  hubView,
  toHubContest,
  type Hub,
  type HubContest,
  type HubKind,
} from '../../src/content/hubs.ts';
import { PSY_CATS, PSY_HUB, PSY_TRAIN_PATH, psyCatBySlug, psyTrainPath, type PsyCatDoc } from '../../src/psy/content.ts';
import { generate } from '../../src/psy/generators.ts';
import { PSY_CSS, optionHtml, questionHtml } from '../../src/psy/render.ts';
import type { PsyQuestion } from '../../src/psy/core.ts';
import { PSYCHO_INDEX_PATH, PSYCHO_RECRUITERS, findPsychoRecruiter, psychoIndexDoc, psychoPath, psychoRecruiterDoc, psychoRecruiterFor } from '../../src/content/psychoRecruiters.ts';

export type Lang = 'fr' | 'ar';

export interface ContestRow {
  id: string;
  slug: string;
  title_fr: string | null;
  title_ar: string | null;
  title_original: string | null;
  status: string;
  summary_fr: string | null;
  summary_ar: string | null;
  diploma_fr: string | null;
  positions: number | null;
  region_fr: string | null;
  deadline_date: string | null;
  exam_date: string | null;
  apply_url: string | null;
  source_url: string | null;
  source_org: string | null;
  publication_date: string | null;
  published_at: string | null;
  verified_at: string | null;
  updated_at: string | null;
  grade_fr: string | null;
  reference: string | null;
  administration_id: string | null;
  administrations?: { name_fr: string | null; name_ar: string | null } | null;
  contest_positions?: { position: number; province: string | null; category: string | null; diploma: string | null; specialty: string | null; count: number | null; note: string | null }[];
  stage?: 'ecrit' | 'oral' | 'resultat' | null; // étape publiée après la clôture (emploi-public.ma)
  contest_documents?: { doc_type: string; title_fr: string | null; title_ar: string | null; url: string; position: number | null }[];
}

export interface FolderRow {
  slug: string;
  title_fr: string;
  title_ar: string | null;
  organization: string | null;
  description_fr: string | null;
  description_ar: string | null;
  cover_image?: string | null;
  old_slugs?: string[] | null; // anciennes adresses, redirigées (301) vers le slug actuel
  match_terms?: string[] | null; // mots-clés de rattachement (dossiers créés par la routine)
}

export interface QcmSetRow {
  id: string;
  slug: string;
  folder_slug: string | null;
  title_fr: string;
  title_ar: string | null;
  description_fr: string | null;
  description_ar: string | null;
  language: string | null;
  kind: string | null;
  concours_label: string | null;
  exam_year: number | null;
  source_note: string | null;
  statement?: string | null; // sujet écrit (kind = 'sujet') : texte transcrit
  corrige?: string | null; // corrigé proposé par l'équipe KounKour (pas un corrigé officiel)
  theme?: string | null; // spécialité (rubrique du dossier)
  qcm_questions?: { id: string; position: number; source_number: number | null; question: string; options: string[] }[];
  old_slugs?: string[] | null; // anciennes adresses, redirigées (301) vers le slug actuel
}

export interface Page {
  status: number;
  lang: Lang;
  title: string;
  description: string;
  path: string; // chemin canonique sans ?lang
  indexable: boolean;
  ogType?: 'website' | 'article';
  jsonLd?: object[];
  image?: string | null; // image de partage (URL absolue) ; sinon image du site
  body: string;
  redirect?: string; // chemin cible d'une redirection permanente (ancienne adresse)
  frOnly?: boolean; // page en français seulement : pas de version ?lang=ar
  noAds?: boolean; // contenu périmé (concours clôturé, annulé, résultats) : pas de pub
}

// ─── Utilitaires ─────────────────────────────────────────────────────────────

export function esc(s: unknown): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function truncate(s: string, n: number): string {
  const t = s.replace(/\s+/g, ' ').trim();
  if (t.length <= n) return t;
  const cut = t.slice(0, n - 1);
  const sp = cut.lastIndexOf(' ');
  return `${(sp > n * 0.6 ? cut.slice(0, sp) : cut).replace(/[\s,;:.–-]+$/, '')}…`;
}

// Date du jour au Maroc (les dates limites sont des jours locaux).
export function todayMorocco(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Casablanca' }).format(now);
}

const MONTHS_FR = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'ماي', 'يونيو', 'يوليوز', 'غشت', 'شتنبر', 'أكتوبر', 'نونبر', 'دجنبر'];

export function fmtDate(iso: string | null | undefined, lang: Lang): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
  if (!m) return '';
  const d = Number(m[3]);
  const mo = Number(m[2]) - 1;
  return lang === 'ar' ? `${d} ${MONTHS_AR[mo]} ${m[1]}` : `${d === 1 ? '1er' : d} ${MONTHS_FR[mo]} ${m[1]}`;
}

const L = {
  fr: {
    home: 'Accueil',
    contests: 'Concours',
    prep: 'Préparation',
    community: 'Communauté',
    open: 'Candidatures ouvertes',
    closed: 'Clôturé',
    cancelled: 'Annulé',
    results: 'Résultats publiés',
    published: 'Publié',
    admin: 'Administration',
    status: 'Statut',
    reference: 'Référence',
    grade: 'Grade',
    diploma: 'Diplôme exigé',
    positions: 'Nombre de postes',
    region: 'Région / lieu',
    pubDate: 'Date de publication',
    deadline: 'Date limite de dépôt',
    examDate: 'Date du concours',
    source: 'Source officielle',
    seeOfficial: 'Voir l’annonce officielle',
    apply: 'Candidater sur le site officiel',
    prevails: 'L’annonce officielle prévaut en cas de différence. Seul l’arrêté officiel fait foi.',
    verified: 'Vérifié le',
    others: 'Autres concours de la même administration',
    discuss: 'Discuter de ce concours avec les candidats',
    prepLink: 'Se préparer : annales réelles et QCM',
    allContests: 'Tous les concours',
    openNow: 'Concours ouverts',
    sameSpec: 'Dans la même spécialité',
    allSupports: 'Tous les supports du dossier',
    archives: 'Clôturés, annulés et résultats',
    deadlineShort: 'date limite',
    questions: 'questions',
    realExam: 'Annales réelles',
    writtenExam: 'Sujet d’examen écrit',
    writtenTraining: 'Sujet d’entraînement rédigé par KounKour (pas un sujet réel)',
    corrige: 'Corrigé proposé par l’équipe KounKour',
    corrigeNote: 'Ce n’est pas un corrigé officiel : il a été rédigé par les administrateurs KounKour. Les points que la copie publiée ne permet pas de trancher sont signalés.',
    training: 'Entraînement',
    answersAfter: 'Les réponses et la correction s’affichent après avoir répondu au QCM.',
    start: 'Faire ce QCM',
    supports: 'Supports de préparation',
    noSupports: 'Aucune annale réelle publiée pour ce concours pour l’instant.',
  },
  ar: {
    home: 'الرئيسية',
    contests: 'المباريات',
    prep: 'التحضير',
    community: 'المجتمع',
    open: 'الترشيح مفتوح',
    closed: 'منتهية',
    cancelled: 'ملغاة',
    results: 'النتائج منشورة',
    published: 'منشورة',
    admin: 'الإدارة',
    status: 'الحالة',
    reference: 'المرجع',
    grade: 'الدرجة',
    diploma: 'الشهادة المطلوبة',
    positions: 'عدد المناصب',
    region: 'الجهة / المكان',
    pubDate: 'تاريخ النشر',
    deadline: 'آخر أجل لإيداع الترشيحات',
    examDate: 'تاريخ المباراة',
    source: 'المصدر الرسمي',
    seeOfficial: 'الاطلاع على الإعلان الرسمي',
    apply: 'الترشيح عبر الموقع الرسمي',
    prevails: 'يُعتمد الإعلان الرسمي في حالة أي اختلاف. القرار الرسمي هو المرجع.',
    verified: 'تم التحقق في',
    others: 'مباريات أخرى لنفس الإدارة',
    discuss: 'ناقش هذه المباراة مع المترشحين',
    prepLink: 'التحضير: نماذج حقيقية وأسئلة متعددة الاختيارات',
    allContests: 'جميع المباريات',
    openNow: 'مباريات مفتوحة',
    sameSpec: 'في نفس التخصص',
    allSupports: 'كل دعامات الملف',
    archives: 'منتهية أو ملغاة أو بنتائج منشورة',
    deadlineShort: 'آخر أجل',
    questions: 'سؤال',
    realExam: 'نماذج حقيقية',
    writtenExam: 'موضوع امتحان كتابي',
    writtenTraining: 'موضوع تدريبي من إعداد KounKour (ليس موضوعاً حقيقياً)',
    corrige: 'تصحيح مقترح من فريق KounKour',
    corrigeNote: 'ليس تصحيحاً رسمياً: حرره مشرفو KounKour.',
    training: 'تدريب',
    answersAfter: 'تظهر الأجوبة والتصحيح بعد الإجابة على الاختبار.',
    start: 'إجراء هذا الاختبار',
    supports: 'دعامات التحضير',
    noSupports: 'لا توجد نماذج حقيقية منشورة لهذه المباراة حالياً.',
  },
};

export type ContestState = 'open' | 'closed' | 'cancelled' | 'results' | 'published';

export function contestState(c: Pick<ContestRow, 'status' | 'deadline_date'> & { stage?: ContestRow['stage'] }, today: string): ContestState {
  if (c.status === 'annule') return 'cancelled';
  if (c.status === 'resultats_publies' || c.stage === 'resultat') return 'results';
  if (c.status === 'cloture') return 'closed';
  if (c.deadline_date) return c.deadline_date < today ? 'closed' : 'open';
  return 'published';
}

const stateLabel = (s: ContestState, lang: Lang) => L[lang][s];

const adminName = (c: ContestRow, lang: Lang) =>
  (lang === 'ar' ? c.administrations?.name_ar || c.administrations?.name_fr : c.administrations?.name_fr) || c.source_org || '';

export function contestTitle(c: ContestRow, lang: Lang): string {
  const fr = c.title_fr || c.title_original || c.slug;
  return (lang === 'ar' ? c.title_ar || fr : fr).replace(/\s+/g, ' ').trim();
}

// « Avis de concours de recrutement de X » → « Concours X » (reformulation, aucune donnée ajoutée).
export function shortContestTitle(c: ContestRow, lang: Lang): string {
  const t = contestTitle(c, lang);
  if (lang === 'ar') return t;
  const s = t.replace(/^avis\s+(de\s+|d[’'])?(concours|examen)\s+(de\s+recrutement\s+)?(de\s+la\s+|de\s+l[’']|des\s+|de\s+|d[’'])?/i, '$2 ');
  const out = s === t ? t : s.charAt(0).toUpperCase() + s.slice(1);
  return /^(concours|examen)/i.test(out) ? out : `Concours ${out}`;
}

function yearOf(c: ContestRow): string {
  return (c.deadline_date || c.publication_date || c.published_at || '').slice(0, 4);
}

function link(href: string, text: string, lang: Lang) {
  return `<a href="${esc(withLangPath(href, lang))}">${esc(text)}</a>`;
}

export function withLangPath(path: string, lang: Lang) {
  return lang === 'ar' ? `${path}${path.includes('?') ? '&' : '?'}lang=ar` : path;
}

const STYLE = `<style>.kk-ssr{max-width:760px;margin:0 auto;padding:24px 16px 48px;font-family:"Plus Jakarta Sans","Alexandria",system-ui,sans-serif;color:#242126;line-height:1.6;font-size:15px}.kk-ssr a{color:#8D174B}.kk-ssr h1{font-size:1.6rem;line-height:1.3;margin:.4em 0}.kk-ssr h2{font-size:1.15rem;margin:1.6em 0 .5em}.kk-ssr nav{font-size:13px;color:#6E6773}.kk-ssr dl{display:grid;grid-template-columns:max-content 1fr;gap:6px 16px}.kk-ssr dt{color:#6E6773}.kk-ssr dd{margin:0;font-weight:600}.kk-ssr li{margin:.35em 0}.kk-ssr .muted{color:#6E6773;font-size:13px}.kk-ssr ol ul{list-style:upper-alpha;color:#3f3a43}</style>`;

function frame(lang: Lang, crumbs: { href?: string; text: string }[], inner: string) {
  const sep = lang === 'ar' ? ' ‹ ' : ' › ';
  const trail = crumbs.map((c) => (c.href ? link(c.href, c.text, lang) : `<span>${esc(c.text)}</span>`)).join(sep);
  const t = L[lang];
  return `<div class="kk-ssr" lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">${STYLE}<nav aria-label="breadcrumb">${trail}</nav>${inner}<nav style="margin-top:32px">${[
    link('/concours', t.allContests, lang),
    ...HUB_KINDS.map((k) => link(HUB_INDEX[k], HUB_SHORT_LABEL[k][lang], lang)),
    link('/preparation', t.prep, lang),
    link(GUIDES_PATH, lang === 'ar' ? 'أدلة التحضير' : 'Guides', lang),
    link('/communaute', t.community, lang),
    link(LEGAL_PATH.about, legalDoc('about', lang).title, lang),
    link(LEGAL_PATH.contact, legalDoc('contact', lang).title, lang),
  ].join(' · ')}</nav></div>`;
}

function breadcrumbLd(base: string, lang: Lang, items: { href: string; text: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.text, item: base + withLangPath(it.href, lang) })),
  };
}

function contestLi(c: ContestRow, lang: Lang, today: string) {
  const t = L[lang];
  const st = contestState(c, today);
  const bits = [adminName(c, lang), stateLabel(st, lang), c.deadline_date ? `${t.deadlineShort} : ${fmtDate(c.deadline_date, lang)}` : ''].filter(Boolean);
  return `<li>${link(`/concours/${encodeURIComponent(c.slug)}`, shortContestTitle(c, lang), lang)} <span class="muted">— ${esc(bits.join(' · '))}</span></li>`;
}

// ─── Pages ───────────────────────────────────────────────────────────────────

export function renderHome(lang: Lang, contests: ContestRow[], folders: FolderRow[], sets: QcmSetRow[], today: string): Page {
  const t = L[lang];
  const open = contests
    .filter((c) => contestState(c, today) === 'open')
    .sort((a, b) => (a.deadline_date || '').localeCompare(b.deadline_date || ''))
    .slice(0, 12);
  const withSets = folders.filter((f) => sets.some((s) => s.folder_slug === f.slug));
  const h1 = lang === 'ar' ? 'كونكور — المباريات العمومية بالمغرب' : 'KounKour — Concours publics au Maroc';
  const intro =
    lang === 'ar'
      ? 'كونكور (KounKour، ويُكتب أيضاً كنكور): مباريات التوظيف في القطاع العام بالمغرب من المصادر الرسمية، مع آخر الآجال، الشروط والرابط الرسمي، ونماذج حقيقية للتحضير.'
      : 'KounKour (كونكور, aussi écrit Kounkour ou Councour) : les concours de recrutement du secteur public marocain issus des sources officielles, dates limites, conditions, lien officiel, et annales réelles corrigées pour se préparer.';
  const body = frame(
    lang,
    [{ text: t.home }],
    `<h1>${esc(h1)}</h1><p>${esc(intro)}</p>` +
      (open.length ? `<h2>${esc(t.openNow)}</h2><ul>${open.map((c) => contestLi(c, lang, today)).join('')}</ul><p>${link('/concours', t.allContests, lang)}</p>` : '') +
      (withSets.length
        ? `<h2>${esc(t.prep)}</h2><ul>${withSets.map((f) => `<li>${link(`/preparation/${encodeURIComponent(f.slug)}`, (lang === 'ar' ? f.title_ar : null) || f.title_fr, lang)}</li>`).join('')}</ul>`
        : '')
  );
  return {
    status: 200,
    lang,
    // Marque en tête, avec son écriture arabe : les candidats cherchent « كونكور », « councour »…
    title: lang === 'ar' ? 'كونكور KounKour — مباريات التوظيف العمومي بالمغرب' : 'KounKour (كونكور) — Concours publics au Maroc : dates limites et annales',
    description: truncate(intro, 158),
    path: '/',
    indexable: true,
    jsonLd: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'KounKour', url: '' }],
    body,
  };
}

export function renderContests(lang: Lang, contests: ContestRow[], today: string): Page {
  const t = L[lang];
  const open = contests.filter((c) => contestState(c, today) === 'open').sort((a, b) => (a.deadline_date || '').localeCompare(b.deadline_date || ''));
  const rest = contests.filter((c) => contestState(c, today) !== 'open');
  const h1 = lang === 'ar' ? 'المباريات العمومية بالمغرب' : 'Concours publics au Maroc';
  const desc =
    lang === 'ar'
      ? `${open.length} مباراة مفتوحة حالياً من أصل ${contests.length} منشورة: آخر الآجال، الشروط والرابط الرسمي لكل مباراة.`
      : `${open.length} concours ouverts sur ${contests.length} publiés : date limite, conditions et lien officiel de chaque concours de la fonction publique au Maroc.`;
  const body = frame(
    lang,
    [{ href: '/', text: t.home }, { text: t.contests }],
    `<h1>${esc(h1)}</h1><p>${esc(desc)}</p>` +
      (open.length ? `<h2>${esc(t.openNow)} (${open.length})</h2><ul>${open.map((c) => contestLi(c, lang, today)).join('')}</ul>` : '') +
      (rest.length ? `<h2>${esc(t.archives)} (${rest.length})</h2><ul>${rest.map((c) => contestLi(c, lang, today)).join('')}</ul>` : '')
  );
  return { status: 200, lang, title: lang === 'ar' ? 'المباريات العمومية بالمغرب | كونكور' : 'Concours publics au Maroc : liste et dates limites | KounKour', description: truncate(desc, 158), path: '/concours', indexable: true, body };
}

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

// Dossiers de préparation de la même administration (ex. « Sûreté nationale »),
// rapprochés par le nom exact de l'organisme, jamais par supposition.
export function prepFoldersFor(c: ContestRow, folders: FolderRow[], sets: QcmSetRow[]): FolderRow[] {
  const admin = norm(`${c.administrations?.name_fr || ''} ${c.source_org || ''}`);
  // Métier et grade du concours (règles partagées avec l'application), puis organisme.
  const byJob = prepFolderSlugsFor({
    title: c.title_fr,
    grade: c.grade_fr,
    admin: `${c.administrations?.name_fr || ''} ${c.source_org || ''}`,
    specialty: (c.contest_positions || []).map((p) => p.specialty).filter(Boolean).join(' '),
  }, folders.map((f) => ({ slug: f.slug, matchTerms: f.match_terms })));
  const withContent = (f: FolderRow) => sets.some((s) => s.folder_slug === f.slug && hasContent(s));
  const byOrg = folders.filter((f) => {
    const key = norm((f.organization || '').split('—').pop() || '');
    return key.length >= 6 && admin.includes(key);
  });
  const picked = [...byJob.map((slug) => folders.find((f) => f.slug === slug)).filter((f): f is FolderRow => !!f), ...byOrg];
  return picked.filter((f, i) => withContent(f) && picked.findIndex((x) => x.slug === f.slug) === i).slice(0, 3);
}

// Concours ouverts reliés à un dossier de préparation (liens internes depuis la page du dossier).
export function contestsForFolder(slug: string, contests: ContestRow[], today: string, folders: FolderRow[] = []): ContestRow[] {
  const terms = folders.map((f) => ({ slug: f.slug, matchTerms: f.match_terms }));
  return contests
    .filter((c) => (c.status === 'publie' || c.status === 'mis_a_jour') && (!c.deadline_date || c.deadline_date >= today))
    .filter((c) =>
      prepFolderSlugsFor({
        title: c.title_fr,
        grade: c.grade_fr,
        admin: `${c.administrations?.name_fr || ''} ${c.source_org || ''}`,
        specialty: (c.contest_positions || []).map((p) => p.specialty).filter(Boolean).join(' '),
      }, terms).includes(slug)
    )
    .slice(0, 12);
}

// Détail des postes lu dans l'arrêté, par province (contenu utile pour la recherche).
function postsTable(c: ContestRow, lang: Lang): string {
  const rows = [...(c.contest_positions || [])].sort((a, b) => a.position - b.position);
  if (!rows.length) return '';
  const h = lang === 'ar' ? ['الإقليم', 'الفئة', 'الشهادة', 'التخصص', 'العدد'] : ['Province', 'Catégorie', 'Diplôme', 'Spécialité', 'Postes'];
  return `<h2>${lang === 'ar' ? 'المناصب المفتوحة' : 'Postes ouverts'}</h2><table style="border-collapse:collapse;font-size:13px"><thead><tr>${h.map((x) => `<th style="text-align:start;border-bottom:1px solid #eee;padding:4px">${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows
    .map((p) => `<tr>${[p.province, p.category, p.diploma, p.specialty, p.count ?? (p.note || '?')].map((v) => `<td style="border-bottom:1px solid #f5f5f5;padding:4px">${esc(v ?? '')}</td>`).join('')}</tr>`)
    .join('')}</tbody></table>`;
}

// Étape publiée après la clôture : en tête du titre, c'est ce que les candidats cherchent
// (« résultat concours … », « liste des convoqués … »).
const STAGE_PREFIX: Record<'ecrit' | 'oral' | 'resultat', Record<Lang, string>> = {
  ecrit: { fr: 'Liste des convoqués à l’écrit', ar: 'لائحة المدعوين للكتابي' },
  oral: { fr: 'Liste des convoqués à l’oral', ar: 'لائحة المدعوين للشفوي' },
  resultat: { fr: 'Résultats', ar: 'النتائج' },
};
const STAGE_DOCS: Record<string, Record<Lang, string>> = {
  convoques_ecrit: { fr: 'Liste des candidats convoqués à l’examen écrit (PDF officiel)', ar: 'لائحة المترشحين المدعوين للاختبار الكتابي (PDF رسمي)' },
  convoques_oral: { fr: 'Liste des candidats convoqués à l’entretien oral (PDF officiel)', ar: 'لائحة المترشحين المدعوين للاختبار الشفوي (PDF رسمي)' },
  resultats: { fr: 'Résultats du concours (PDF officiel)', ar: 'نتائج المباراة (PDF رسمي)' },
};


// Fiche établie depuis la seule page emploi-public, en attente de son arrêté : pas indexée.
const PAGE_ONLY = /fiche établie depuis la page emploi-public|Voir l'arrêté \(fiche établie/i;

// Qualité de l'index (refus AdSense « contenu de faible valeur » du 02/12/2026) : Google ne
// voit que des pages utiles. Une fiche concours est indexée tant que le concours est ouvert et
// pendant 30 jours après sa date limite (convocations, résultats) ; ensuite, et pour une fiche
// « page seule » ou un concours annulé : noindex et hors sitemap. La fiche reste visible.
export const CLOSED_INDEX_DAYS = 30;
function shiftDays(day: string, n: number): string {
  const d = new Date(`${day}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
export function contestIndexable(c: Pick<ContestRow, 'status' | 'deadline_date' | 'summary_fr' | 'summary_ar'>, today: string): boolean {
  if (PAGE_ONLY.test(`${c.summary_fr || ''} ${c.summary_ar || ''}`)) return false;
  if (c.status === 'annule') return false;
  if (!c.deadline_date) return c.status === 'publie' || c.status === 'mis_a_jour';
  return c.deadline_date >= shiftDays(today, -CLOSED_INDEX_DAYS);
}
const ORAL_FOLDER_SLUG = 'concours-reussir-oral';

// Contenu propre à la fiche, construit uniquement à partir de l'arrêté (résumé en base) :
// rubriques lisibles, calendrier, préparation conseillée et questions fréquentes.
function contestGuide(c: ContestRow, lang: Lang, prepFolders: FolderRow[], short: string, today = todayMorocco()): { html: string; faq: { q: string; a: string }[] } {
  const fr = lang === 'fr';
  const sum = splitSummary(c.summary_fr || '');
  const part = (k: string) => sum.parts.find((x) => x.key === k)?.body || '';
  const list = (k: string) => {
    const b = part(k);
    if (!b) return '';
    const it = summaryItems(k, b);
    const attr = fr ? '' : ' lang="fr" dir="ltr"';
    return it.length > 1 ? `<ul${attr}>${it.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p${attr}>${esc(b)}</p>`;
  };
  const H = (fr_: string, ar: string) => `<h2>${esc(fr ? fr_ : ar)}</h2>`;
  let html = '';
  const who = [part('Diplôme') && `<h3>${esc(fr ? 'Diplôme exigé' : 'الشهادة المطلوبة')}</h3>${list('Diplôme')}`, part('Conditions') && `<h3>${esc(fr ? 'Conditions' : 'الشروط')}</h3>${list('Conditions')}`, part('Âge') && `<h3>${esc(fr ? 'Âge' : 'السن')}</h3>${list('Âge')}`].filter(Boolean).join('');
  if (who) html += H('Qui peut se présenter ?', 'من يمكنه الترشح؟') + who;
  if (part('Épreuves')) html += H('Déroulement du concours : les épreuves', 'مراحل المباراة: الاختبارات') + list('Épreuves');
  if (part('Candidature')) html += H('Comment déposer sa candidature', 'كيفية إيداع الترشيح') + list('Candidature');
  if (part('Pièces')) html += H('Pièces du dossier', 'وثائق ملف الترشيح') + list('Pièces');
  // Calendrier : seulement des dates publiées.
  const cal: string[] = [];
  if (c.publication_date) cal.push(`${fr ? 'Publication de l’avis' : 'نشر الإعلان'} : ${fmtDate(c.publication_date, lang)}`);
  if (c.deadline_date) cal.push(`${fr ? 'Date limite de dépôt' : 'آخر أجل للإيداع'} : ${fmtDate(c.deadline_date, lang)}`);
  if (c.exam_date) cal.push(`${fr ? 'Date du concours' : 'تاريخ المباراة'} : ${fmtDate(c.exam_date, lang)}${part('Date du concours') ? ` (${part('Date du concours')})` : ''}`);
  if (sum.note) cal.push(sum.note);
  if (cal.length) html += H('Calendrier du concours', 'الجدول الزمني للمباراة') + `<ul>${cal.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  // Préparation conseillée selon les épreuves annoncées.
  const ep = part('Épreuves').toLowerCase();
  const prep: string[] = [];
  for (const f of prepFolders) prep.push(`<li>${link(`/preparation/${encodeURIComponent(f.slug)}`, folderTitle(f, lang), lang)}${(fr ? f.description_fr : f.description_ar || f.description_fr) ? ` : ${esc(truncate((fr ? f.description_fr : f.description_ar || f.description_fr) || '', 160))}` : ''}</li>`);
  if (/oral|entretien|exposé|discussion/.test(ep) && !prepFolders.some((f) => f.slug === ORAL_FOLDER_SLUG))
    prep.push(`<li>${link(`/preparation/${ORAL_FOLDER_SLUG}`, fr ? 'Réussir l’oral : questions du jury, stress et CV' : 'النجاح في الشفوي: أسئلة اللجنة والتوتر والسيرة الذاتية', lang)}</li>`);
  if (/qcm|choix multiples/.test(ep)) prep.push(`<li>${esc(fr ? 'L’écrit est un QCM : entraînez-vous avec les QCM corrigés des dossiers ci-dessus.' : 'الاختبار الكتابي على شكل أسئلة متعددة الاختيارات: تدرب بالأسئلة المصححة في الملفات أعلاه.')}</li>`);
  const name = short.replace(/^Concours\s+/i, '');
  if (prep.length) html += H(`Comment se préparer : ${name}`, `كيف تستعد لهذه المباراة`) + `<ul>${prep.join('')}</ul>`;
  // Conseils KounKour pour CE concours (src/utils/contestTips.ts, identiques dans l'application).
  const tips = contestTips({ summaryFr: c.summary_fr || '', deadlineISO: c.deadline_date, today, hasDiploma: !!c.diploma_fr, cancelled: c.status === 'annule' }, lang);
  if (tips.length >= 2) {
    const gl = GUIDES.slice(0, 4).map((g) => `<li>${link(guidePath(g.slug), fr ? g.title : g.ar.title, lang)}</li>`).join('');
    html += H('Les conseils KounKour pour ce concours', 'نصائح كونكور لهذه المباراة') + `<ul>${tips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` + (gl ? `<p>${esc(fr ? 'Pour aller plus loin, nos guides :' : 'للمزيد، دلائلنا:')}</p><ul>${gl}</ul>` : '');
  }
  // Questions fréquentes : réponses tirées de la fiche, jamais inventées.
  const faq: { q: string; a: string }[] = [];
  if (c.deadline_date) faq.push({ q: fr ? 'Quelle est la date limite de dépôt des candidatures ?' : 'ما هو آخر أجل لإيداع الترشيحات؟', a: `${fmtDate(c.deadline_date, lang)}.` });
  if (part('Diplôme')) faq.push({ q: fr ? 'Quel diplôme faut-il pour se présenter ?' : 'ما هي الشهادة المطلوبة؟', a: part('Diplôme') });
  if (part('Âge')) faq.push({ q: fr ? 'Quelle est la limite d’âge ?' : 'ما هو السن المطلوب؟', a: part('Âge') });
  if (part('Candidature')) faq.push({ q: fr ? 'Comment déposer le dossier ?' : 'كيف يتم إيداع الملف؟', a: part('Candidature') });
  if (part('Épreuves')) faq.push({ q: fr ? 'Quelles sont les épreuves ?' : 'ما هي الاختبارات؟', a: part('Épreuves') });
  if (c.exam_date) faq.push({ q: fr ? 'Quand a lieu le concours ?' : 'متى تجرى المباراة؟', a: `${fmtDate(c.exam_date, lang)}${part('Date du concours') ? ` (${part('Date du concours')})` : ''}.` });
  if (faq.length >= 2) html += H('Questions fréquentes', 'أسئلة متكررة') + faq.map((x) => `<h3>${esc(x.q)}</h3><p${fr || !/[a-zé]/i.test(x.a) ? '' : ' lang="fr" dir="ltr"'}>${esc(x.a)}</p>`).join('');
  return { html, faq: faq.length >= 2 ? faq : [] };
}

export function renderContest(lang: Lang, c: ContestRow, related: ContestRow[], base: string, today: string, prepFolders: FolderRow[] = [], hubLinks: { href: string; text: string }[] = []): Page {
  const t = L[lang];
  const st = contestState(c, today);
  const title = contestTitle(c, lang);
  const admin = adminName(c, lang);
  const year = yearOf(c);
  const short = shortContestTitle(c, lang);
  // Titre : intitulé + année ; l'administration seulement si elle tient en entier.
  const withYear = `${short}${year && !short.includes(year) ? ` ${year}` : ''}`;
  const stagePrefix = c.stage ? `${STAGE_PREFIX[c.stage][lang]} : ` : '';
  const pageTitle =
    stagePrefix + (admin && !short.toLowerCase().includes(admin.toLowerCase()) && `${stagePrefix}${withYear} – ${admin}`.length <= 62 ? `${withYear} – ${admin}` : withYear);
  const stageDocs = [...(c.contest_documents || [])]
    .filter((d) => STAGE_DOCS[d.doc_type] && /^https:\/\/www\.emploi-public\.ma\//.test(d.url))
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
  const summary = lang === 'ar' ? c.summary_ar || c.summary_fr : c.summary_fr;
  const summaryIsFallback = lang === 'ar' && !c.summary_ar && !!c.summary_fr;

  const facts: [string, string][] = [];
  if (admin) facts.push([t.admin, admin]);
  facts.push([t.status, stateLabel(st, lang)]);
  if (c.reference) facts.push([t.reference, c.reference]);
  if (c.grade_fr) facts.push([t.grade, c.grade_fr]);
  if (c.diploma_fr) facts.push([t.diploma, c.diploma_fr]);
  if (c.positions) facts.push([t.positions, String(c.positions)]);
  if (c.region_fr) facts.push([t.region, c.region_fr]);
  if (c.publication_date) facts.push([t.pubDate, fmtDate(c.publication_date, lang)]);
  if (c.deadline_date) facts.push([t.deadline, fmtDate(c.deadline_date, lang)]);
  if (c.exam_date) facts.push([t.examDate, fmtDate(c.exam_date, lang)]);

  let description: string;
  const stageLine = c.stage
    ? lang === 'ar'
      ? `${STAGE_PREFIX[c.stage].ar} منشورة (PDF رسمي). `
      : `${STAGE_PREFIX[c.stage].fr} ${c.stage === 'resultat' ? 'publiés' : 'publiée'} : PDF officiel. `
    : '';
  if (summary) description = truncate(stageLine + summary, 158);
  else {
    const bits = [
      `${short}${admin ? ` – ${admin}` : ''}.`,
      c.positions ? (lang === 'ar' ? `${c.positions} منصب.` : `${c.positions} postes.`) : '',
      c.deadline_date ? `${t.deadline} : ${fmtDate(c.deadline_date, lang)}.` : '',
      lang === 'ar' ? 'الشروط والرابط الرسمي.' : 'Conditions, diplôme exigé et lien officiel.',
    ];
    description = truncate(stageLine + bits.filter(Boolean).join(' '), 158);
  }

  const guide = contestGuide(c, lang, prepFolders, short, today);
  const pageOnly = PAGE_ONLY.test(`${c.summary_fr || ''} ${c.summary_ar || ''}`);

  const officialLinks = [
    c.source_url ? `<li><a href="${esc(c.source_url)}" rel="nofollow noopener" target="_blank">${esc(t.seeOfficial)}</a></li>` : '',
    c.apply_url && c.apply_url !== c.source_url ? `<li><a href="${esc(c.apply_url)}" rel="nofollow noopener" target="_blank">${esc(t.apply)}</a></li>` : '',
  ].join('');

  const body = frame(
    lang,
    [{ href: '/', text: t.home }, { href: '/concours', text: t.contests }, { text: short }],
    `<h1>${esc(title)}</h1>` +
      `<dl>${facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` +
      (stageDocs.length
        ? `<h2>${lang === 'ar' ? 'تتبع المباراة' : 'Suivi du concours'}</h2><ul>${stageDocs
            .map((d) => `<li><a href="${esc(d.url)}" rel="nofollow noopener" target="_blank">${esc(STAGE_DOCS[d.doc_type][lang])}</a></li>`)
            .join('')}</ul>`
        : '') +
      postsTable(c, lang) +
      (guide.html ? (summary && splitSummary(summary).intro ? `<p${summaryIsFallback ? ' lang="fr" dir="ltr"' : ''}>${esc(splitSummary(summary).intro)}</p>` : '') + guide.html
        : summary ? `<h2>${lang === 'ar' ? 'ملخص' : 'Résumé'}</h2><p${summaryIsFallback ? ' lang="fr" dir="ltr"' : ''}>${esc(summary)}</p>` : '') +
      `<h2>${esc(t.source)}</h2>` +
      (c.source_org ? `<p>${esc(c.source_org)}</p>` : '') +
      (officialLinks ? `<ul>${officialLinks}</ul>` : '') +
      (c.verified_at ? `<p class="muted">${esc(t.verified)} ${esc(fmtDate(c.verified_at, lang))}</p>` : '') +
      `<p class="muted">${esc(t.prevails)}</p>` +
      (prepFolders.length && guide.html.includes('/preparation/')
        ? ''
        : prepFolders.length
        ? `<h2>${esc(t.prepLink)}</h2><ul>${prepFolders.map((f) => `<li>${link(`/preparation/${encodeURIComponent(f.slug)}`, folderTitle(f, lang), lang)}</li>`).join('')}</ul>`
        : `<p>${link('/preparation', t.prepLink, lang)}</p>`) +
      `<p>${link('/communaute', t.discuss, lang)}</p>` +
      (related.length ? `<h2>${esc(t.others)}</h2><ul>${related.map((r) => contestLi(r, lang, today)).join('')}</ul>` : '') +
      (hubLinks.length ? `<h2>${esc(lang === 'ar' ? 'مباريات مشابهة' : 'Concours similaires')}</h2><ul>${hubLinks.map((h) => `<li>${link(h.href, h.text, lang)}</li>`).join('')}</ul>` : '')
  );

  const jsonLd: object[] = [
    breadcrumbLd(base, lang, [
      { href: '/', text: t.home },
      { href: '/concours', text: t.contests },
      { href: `/concours/${encodeURIComponent(c.slug)}`, text: short },
    ]),
  ];
  // JobPosting seulement si l'annonce fournit réellement les champs exigés
  // (titre, description, date de publication, recruteur, lieu) et n'est pas annulée.
  const datePosted = c.publication_date || (c.published_at || '').slice(0, 10);
  const hiring = c.administrations?.name_fr || c.source_org;
  // Concours en cours d'épreuves ou terminé (liste publiée) : plus une offre, pas de JobPosting.
  if (st !== 'cancelled' && !c.stage && c.summary_fr && datePosted && hiring && c.region_fr && c.title_fr) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'JobPosting',
      title: c.title_fr,
      description: c.summary_fr,
      datePosted,
      ...(c.deadline_date ? { validThrough: `${c.deadline_date}T23:59:59+01:00` } : {}),
      hiringOrganization: { '@type': 'Organization', name: hiring },
      jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressRegion: c.region_fr, addressCountry: 'MA' } },
      ...(c.positions ? { totalJobOpenings: c.positions } : {}),
      ...(c.reference ? { identifier: { '@type': 'PropertyValue', name: hiring, value: c.reference } } : {}),
    });
  }

  if (guide.faq.length)
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faq.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
    });

  return {
    status: 200,
    lang,
    title: `${truncate(pageTitle, 62)} | KounKour`,
    description,
    path: `/concours/${encodeURIComponent(c.slug)}`,
    // Fiche « page seule », concours annulé ou clôturé depuis plus de 30 jours : visible, pas indexée.
    indexable: !pageOnly && contestIndexable(c, today),
    noAds: st === 'closed' || st === 'cancelled' || st === 'results',
    ogType: 'article',
    jsonLd,
    body,
  };
}

const folderTitle = (f: FolderRow, lang: Lang) => (lang === 'ar' ? f.title_ar || f.title_fr : f.title_fr);
const setTitle = (s: QcmSetRow, lang: Lang) => (lang === 'ar' ? s.title_ar || s.title_fr : s.title_fr);
const qCount = (s: QcmSetRow) => s.qcm_questions?.length ?? 0;
// Sujet écrit : réel (kind « sujet ») ou d'entraînement KounKour (énoncé sans questions).
const isSujet = (s: QcmSetRow) => s.kind === 'sujet' || (s.kind === 'entrainement' && qCount(s) === 0 && !!s.statement?.trim());
// Contenu publiable : un QCM avec questions, ou un sujet écrit transcrit.
export const hasContent = (s: QcmSetRow) => qCount(s) > 0 || (isSujet(s) && !!s.statement?.trim());
// Dossier indexé : au moins deux supports utiles, ou une annale / un sujet réel.
export const folderIndexable = (sets: QcmSetRow[]) => {
  const ok = sets.filter(hasContent);
  return ok.length >= 2 || ok.some((x) => x.kind !== 'entrainement');
};
// Titre d'un sujet corrigé : le nom est raccourci pour que « sujet et corrigé » reste toujours visible.
const withCorrige = (name: string, lang: Lang) => {
  const base = name.replace(/ : sujet complet$/, '');
  return lang === 'ar' ? `${truncate(base, 44)}: الموضوع والتصحيح` : `${truncate(withConcours(base, lang), 50)} : sujet et corrigé`;
};
// « Concours … » en tête du titre : c'est le premier mot tapé par les candidats sur Google.
// La banque psychotechnique universelle ne prépare pas un concours précis : pas de préfixe « Concours ».
const PSY_FOLDER = 'tests-psychotechniques';
const PSY_FOLDER_EN = 'psychometric-tests';
const isPsyFolder = (slug: string | null | undefined) => slug === PSY_FOLDER || slug === PSY_FOLDER_EN;
const withConcours = (name: string, lang: Lang) => (lang === 'fr' && !/^concours/i.test(name) ? `Concours ${name}` : name);
const kindLabel = (s: QcmSetRow, t: (typeof L)[Lang]) =>
  s.kind === 'sujet' ? t.writtenExam : s.kind === 'annales' ? t.realExam : isSujet(s) ? t.writtenTraining : t.training;

// Texte d'un sujet écrit : « ## » / « ### » = titres, ligne vide = paragraphe.
function statementHtml(text: string): string {
  // Une ligne = une direction : les sujets mêlent arabe et français dans un même bloc.
  const lines = (t: string) => `<p>${t.split('\n').map((l) => `<span dir="auto" style="display:block">${esc(l)}</span>`).join('')}</p>`;
  return text
    .split(/\n\s*\n/)
    .map((block) => {
      const b = block.trim();
      const h = /^(#{2,3})\s+(.*)$/.exec(b.split('\n')[0]);
      if (h) {
        const rest = b.split('\n').slice(1).join('\n').trim();
        return `<h${h[1].length} dir="auto">${esc(h[2])}</h${h[1].length}>${rest ? lines(rest) : ''}`;
      }
      return lines(b);
    })
    .join('');
}

function setLi(s: QcmSetRow, lang: Lang) {
  const t = L[lang];
  const meta = [kindLabel(s, t), s.concours_label, s.exam_year ? String(s.exam_year) : '', isSujet(s) ? '' : `${qCount(s)} ${t.questions}`].filter(Boolean);
  return `<li>${link(`/preparation/qcm/${encodeURIComponent(s.slug)}`, setTitle(s, lang), lang)} <span class="muted">— ${esc(meta.join(' · '))}</span></li>`;
}

export function renderPrep(lang: Lang, folders: FolderRow[], sets: QcmSetRow[]): Page {
  const t = L[lang];
  const h1 = lang === 'ar' ? 'التحضير للمباريات: نماذج حقيقية وأسئلة متعددة الاختيارات' : 'Préparation aux concours : annales réelles et QCM';
  const desc =
    lang === 'ar'
      ? 'ملف لكل مباراة: نماذج حقيقية منقولة حرفياً مع التصحيح بعد الإجابة، وتتبع تقدمك.'
      : 'Un dossier par concours : sujets réels transcrits mot pour mot, correction après réponse et suivi de votre progression.';
  const items = folders
    .map((f) => ({ f, n: sets.filter((s) => s.folder_slug === f.slug) }))
    .filter((x) => x.n.length > 0)
    .map(({ f, n }) => `<li>${link(`/preparation/${encodeURIComponent(f.slug)}`, folderTitle(f, lang), lang)} <span class="muted">— ${n.length} ${lang === 'ar' ? 'دعامة' : n.length > 1 ? 'supports' : 'support'}, ${n.reduce((a, s) => a + qCount(s), 0)} ${esc(t.questions)}</span></li>`)
    .join('');
  const guides = `<h2>${lang === 'ar' ? 'أدلة التحضير' : 'Guides de préparation'}</h2><ul>${GUIDES.map((g) => `<li>${link(guidePath(g.slug), guideText(g, lang).title, lang)} <span class="muted">— ${esc(truncate(guideText(g, lang).description, 140))}</span></li>`).join('')}</ul>`;
  const body = frame(lang, [{ href: '/', text: t.home }, { text: t.prep }], `<h1>${esc(h1)}</h1><p>${esc(desc)}</p>${guides}${items ? `<h2>${lang === 'ar' ? 'ملفات التحضير' : 'Dossiers par concours'}</h2><ul>${items}</ul>` : ''}`);
  return { status: 200, lang, title: lang === 'ar' ? 'التحضير للمباريات: نماذج حقيقية | كونكور' : 'Préparation concours Maroc : annales réelles et QCM | KounKour', description: truncate(desc, 158), path: '/preparation', indexable: true, body };
}

export function renderFolder(lang: Lang, f: FolderRow, sets: QcmSetRow[], base: string, openContests: ContestRow[] = [], today = ''): Page {
  const t = L[lang];
  const name = folderTitle(f, lang);
  const h1 = lang === 'ar' ? `${name}: نماذج حقيقية وأسئلة للتحضير` : `${name} : annales et QCM pour préparer le concours`;
  const fdesc = (lang === 'ar' ? f.description_ar : null) || f.description_fr || '';
  const desc = truncate(
    [fdesc, sets.length ? (lang === 'ar' ? `${sets.length} دعامة، ${sets.reduce((a, s) => a + qCount(s), 0)} سؤال.` : `${sets.length} ${sets.length > 1 ? 'supports' : 'support'}, ${sets.reduce((a, s) => a + qCount(s), 0)} questions.`) : ''].filter(Boolean).join(' '),
    158
  );
  const body = frame(
    lang,
    [{ href: '/', text: t.home }, { href: '/preparation', text: t.prep }, { text: name }],
    `<h1>${esc(h1)}</h1>${f.organization ? `<p class="muted">${esc(f.organization)}</p>` : ''}${fdesc ? `<p>${esc(fdesc)}</p>` : ''}<h2>${esc(t.supports)}</h2>${sets.length ? `<ul>${sets.map((s) => setLi(s, lang)).join('')}</ul>` : `<p>${esc(t.noSupports)}</p>`}${
      openContests.length
        ? `<h2>${esc(t.openNow)} (${openContests.length})</h2><ul>${openContests.map((c) => contestLi(c, lang, today)).join('')}</ul>`
        : ''
    }${
      f.slug === PSY_FOLDER
        ? `<h2>${esc(lang === 'ar' ? 'الاختبارات النفسية التقنية حسب المؤسسة' : 'Tests psychotechniques par recruteur')}</h2><ul>${PSYCHO_RECRUITERS.map(
            (r) => `<li>${link(psychoPath(r.slug), `${lang === 'ar' ? 'الاختبارات النفسية التقنية' : 'Tests psychotechniques'} ${r.name[lang]}`, lang)}</li>`,
          ).join('')}</ul>`
        : ''
    }`
  );
  return {
    status: 200,
    lang,
    title: `${truncate(
      f.slug === PSY_FOLDER_EN
        ? `${name}: free practice tests with answers`
        : f.slug === PSY_FOLDER
        ? lang === 'ar' ? `${name}: تمارين مصححة وبطاقات منهجية` : `${name} : QCM corrigés et fiches méthode`
        : lang === 'ar' ? `${name}: نماذج حقيقية` : `${withConcours(name, lang)} : annales et QCM corrigés`,
      62,
    )} | KounKour`,
    description: desc || truncate(h1, 158),
    path: `/preparation/${encodeURIComponent(f.slug)}`,
    // Un dossier qui ne regroupe qu'un seul QCM d'entraînement n'apporte rien de plus que ce QCM
    // (refus AdSense « faible valeur », 02/12/2026) : non indexé, le QCM lui-même reste indexé.
    indexable: isPsyFolder(f.slug) ? sets.length > 0 : folderIndexable(sets),
    jsonLd: [breadcrumbLd(base, lang, [{ href: '/', text: t.home }, { href: '/preparation', text: t.prep }, { href: `/preparation/${encodeURIComponent(f.slug)}`, text: name }])],
    image: f.cover_image || null,
    body,
  };
}

export function renderQcm(
  lang: Lang,
  s: QcmSetRow,
  folder: FolderRow | null,
  base: string,
  siblings: QcmSetRow[] = [],
  openContests: ContestRow[] = [],
  today = '',
): Page {
  const t = L[lang];
  const name = setTitle(s, lang);
  const qs = [...(s.qcm_questions || [])].sort((a, b) => a.position - b.position);
  const cl = s.language === 'ar' ? 'ar' : s.language === 'en' ? 'en' : 'fr';
  const desc = (lang === 'ar' ? s.description_ar : null) || s.description_fr || '';
  const crumbs = [{ href: '/', text: t.home }, { href: '/preparation', text: t.prep }];
  if (folder) crumbs.push({ href: `/preparation/${encodeURIComponent(folder.slug)}`, text: folderTitle(folder, lang) });
  const meta = [kindLabel(s, t), s.concours_label, s.exam_year ? String(s.exam_year) : '', isSujet(s) ? '' : `${qs.length} ${t.questions}`].filter(Boolean);
  // Suite de la visite : la même spécialité d'abord, puis les concours ouverts du métier.
  const related = [...siblings.filter((x) => hasContent(x) && x.theme && x.theme === s.theme), ...siblings.filter((x) => hasContent(x) && (!x.theme || x.theme !== s.theme))].slice(0, 6);
  const nextHtml = `${
    related.length ? `<h2>${esc(t.sameSpec)}${s.theme ? ` : ${esc(s.theme)}` : ''}</h2><ul>${related.map((x) => setLi(x, lang)).join('')}</ul>` : ''
  }${openContests.length ? `<h2>${esc(t.openNow)}</h2><ul>${openContests.map((c) => contestLi(c, lang, today)).join('')}</ul>` : ''}${
    folder ? `<p>${link(`/preparation/${encodeURIComponent(folder.slug)}`, `${t.allSupports} « ${folderTitle(folder, lang)} »`, lang)}</p>` : ''
  }`;
  const list = qs
    .map((q) => `<li${q.source_number ? ` value="${q.source_number}"` : ''}><p>${esc(q.question)}</p><ul>${(q.options || []).map((o) => `<li>${esc(o)}</li>`).join('')}</ul></li>`)
    .join('');
  const body = frame(
    lang,
    [...crumbs, { text: name }],
    `<h1>${esc(name)}</h1><p class="muted">${esc(meta.join(' · '))}</p>${desc ? `<p>${esc(desc)}</p>` : ''}${s.source_note ? `<p class="muted">${esc(s.source_note)}</p>` : ''}${
      isSujet(s)
        ? `<div lang="${cl}">${statementHtml(s.statement || "")}</div>${
            s.corrige
              ? `<h2>${esc(t.corrige)}</h2><p class="muted">${esc(t.corrigeNote)}</p><div lang="${cl}">${statementHtml(s.corrige)}</div>`
              : ''
          }`
        : `<p><strong>${esc(t.answersAfter)}</strong></p><ol lang="${cl}" dir="${cl === 'ar' ? 'rtl' : 'ltr'}">${list}</ol>`
    }${nextHtml}`
  );
  return {
    status: 200,
    lang,
    // Un sujet avec corrigé KounKour l'annonce dès le titre (« sujet et corrigé » est la recherche des candidats).
    title: `${s.corrige && isSujet(s) ? withCorrige(name, lang) : truncate(isPsyFolder(s.folder_slug) ? name : withConcours(name, lang), 70)} | KounKour`,
    description: truncate(desc || `${name} — ${meta.join(' · ')}`, 158),
    path: `/preparation/qcm/${encodeURIComponent(s.slug)}`,
    indexable: hasContent(s),
    ogType: 'article',
    jsonLd: [breadcrumbLd(base, lang, [...crumbs, { href: `/preparation/qcm/${encodeURIComponent(s.slug)}`, text: name }] as { href: string; text: string }[])],
    body,
  };
}

export function renderCommunity(lang: Lang): Page {
  const t = L[lang];
  const h1 = lang === 'ar' ? 'مجتمع المترشحين للمباريات العمومية' : 'Communauté des candidats aux concours publics';
  const desc =
    lang === 'ar'
      ? 'أسئلة وأجوبة ونقاشات حسب المباراة بين المترشحين للمباريات العمومية بالمغرب.'
      : 'Questions, réponses et discussions par concours entre candidats aux concours publics au Maroc.';
  return { status: 200, lang, title: `${lang === 'ar' ? 'مجتمع المترشحين' : 'Communauté des candidats'} | KounKour`, description: desc, path: '/communaute', indexable: true, body: frame(lang, [{ href: '/', text: t.home }, { text: t.community }], `<h1>${esc(h1)}</h1><p>${esc(desc)}</p>`) };
}

export function renderLegal(lang: Lang, kind: LegalKind): Page {
  const t = L[lang];
  const d = legalDoc(kind, lang);
  const inner = `<h1>${esc(d.title)}</h1><p>${esc(d.intro)}</p>${d.sections
    .map((s) => `<h2>${esc(s.title)}</h2>${s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}`)
    .join('')}`;
  return { status: 200, lang, title: `${d.title} | KounKour`, description: truncate(d.intro, 160), path: LEGAL_PATH[kind], indexable: true, body: frame(lang, [{ href: '/', text: t.home }, { text: d.title }], inner) };
}

// Concours ouverts d'un recruteur « tests psychotechniques » (même reconnaissance que l'application).
export function contestsForPsychoRecruiter(slug: string, contests: ContestRow[], today: string): ContestRow[] {
  return contests
    .filter((c) => (c.status === 'publie' || c.status === 'mis_a_jour') && (!c.deadline_date || c.deadline_date >= today))
    .filter((c) => psychoRecruiterFor(`${c.title_fr || ''} ${c.administrations?.name_fr || ''} ${c.source_org || ''}`)?.slug === slug)
    .sort((a, b) => (a.deadline_date || '9999').localeCompare(b.deadline_date || '9999'));
}

const PSY_START = [
  { set: 'test-psychotechnique-support-methode-fr', fr: 'Fiche méthode : les 7 familles d’exercices', ar: 'البطاقة المنهجية: العائلات السبع للتمارين' },
  { set: 'test-psychotechnique-suites-numeriques-fr', fr: 'Suites numériques (15 questions corrigées)', ar: 'سلاسل الأعداد (15 سؤالاً مصححاً)' },
  { set: 'test-psychotechnique-raisonnement-logique-fr', fr: 'Raisonnement logique (15 questions corrigées)', ar: 'الاستدلال المنطقي (15 سؤالاً مصححاً)' },
  { set: 'test-psychotechnique-blanc-1-fr', fr: 'Test blanc : 30 questions en 20 minutes', ar: 'اختبار تجريبي: 30 سؤالاً في 20 دقيقة' },
];

// Pages « tests psychotechniques » : ensemble des recruteurs, puis une page par recruteur.
export function renderPsycho(lang: Lang, slug: string | null, base: string, contests: ContestRow[], today: string): Page | null {
  const t = L[lang];
  const fr = lang === 'fr';
  const rec = slug ? findPsychoRecruiter(slug) : null;
  if (slug && !rec) return null;
  const doc = rec ? psychoRecruiterDoc(rec, lang) : psychoIndexDoc(lang);
  const path = rec ? psychoPath(rec.slug) : PSYCHO_INDEX_PATH;
  const indexText = fr ? 'Tests psychotechniques' : 'الاختبارات النفسية التقنية';
  const crumbs: { href: string; text: string }[] = [{ href: '/', text: t.home }, { href: '/preparation', text: t.prep }, { href: PSYCHO_INDEX_PATH, text: indexText }];
  if (rec) crumbs.push({ href: path, text: rec.name[lang] });
  const sections = doc.sections
    .map((sec, i) => {
      const src =
        rec && i === 0
          ? `<p class="muted">${esc(fr ? 'Source : ' : 'المصدر: ')}${
              rec.sourceUrl.startsWith('/') ? link(rec.sourceUrl, rec.realSet ? rec.realSet.label[lang] : rec.sourceLabel, lang) : `<a href="${esc(rec.sourceUrl)}" rel="noopener">${esc(rec.sourceLabel)}</a>`
            }</p>`
          : '';
      return `<h2>${esc(sec.title)}</h2>${sec.paragraphs.map((x) => `<p>${esc(x)}</p>`).join('')}${sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}${src}`;
    })
    .join('');
  const start = `<h2>${esc(fr ? "S'entraîner gratuitement" : 'تدرب مجاناً')}</h2><ul><li>${link(PSY_TRAIN_PATH, fr ? 'Tests psychotechniques interactifs : matrices de Raven, dominos, cubes, logique mécanique, barrage, suites' : 'اختبارات تفاعلية (بالفرنسية)', 'fr')}</li>${PSY_START.map((x) => `<li>${link(`/preparation/qcm/${x.set}`, x[lang], lang)}</li>`).join('')}<li>${link(
    `/preparation/${PSY_FOLDER}`,
    fr ? 'Toutes les séries corrigées (dossier tests psychotechniques)' : 'كل السلاسل المصححة',
    lang,
  )}</li><li><a href="/preparation/${PSY_FOLDER_EN}" hreflang="en">Psychometric tests in English</a></li></ul><p class="muted">${esc(
    fr ? "Exercices d'entraînement rédigés par KounKour : ce ne sont pas les sujets officiels des recruteurs." : 'تمارين تدريبية من إعداد KounKour، وليست المواضيع الرسمية للمؤسسات.',
  )}</p>`;
  const open = rec ? contestsForPsychoRecruiter(rec.slug, contests, today).slice(0, 8) : [];
  const openHtml = open.length ? `<h2>${esc(t.openNow)} (${open.length})</h2><ul>${open.map((c) => contestLi(c, lang, today)).join('')}</ul>` : '';
  const recList = rec
    ? `<h2>${esc(fr ? 'Autres recruteurs' : 'مؤسسات أخرى')}</h2><ul>${PSYCHO_RECRUITERS.filter((r) => r.slug !== rec.slug).map((r) => `<li>${link(psychoPath(r.slug), `${indexText} ${r.name[lang]}`, lang)}</li>`).join('')}</ul>`
    : `<h2>${esc(fr ? 'Recruteurs (source à l’appui)' : 'المؤسسات (مع المصدر)')}</h2><ul>${PSYCHO_RECRUITERS.map(
        (r) => `<li>${link(psychoPath(r.slug), `${indexText} ${r.name[lang]}`, lang)} <span class="muted">— ${esc(truncate(r.fact[lang], 150))}</span></li>`,
      ).join('')}</ul>`;
  const faq = doc.faq.length ? `<h2>${esc(fr ? 'Questions fréquentes' : 'أسئلة متداولة')}</h2>${doc.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}` : '';
  const jsonLd: object[] = [breadcrumbLd(base, lang, crumbs)];
  if (doc.faq.length)
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: doc.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  const body = frame(lang, crumbs.map((c, i) => (i === crumbs.length - 1 ? { text: c.text } : c)), `<h1>${esc(doc.h1)}</h1><p>${esc(doc.intro)}</p>${rec ? '' : recList}${sections}${start}${openHtml}${faq}${rec ? recList : ''}`);
  return { status: 200, lang, title: `${truncate(doc.title, 72)} | KounKour`, description: truncate(doc.description, 158), path, indexable: true, jsonLd, body };
}

// ─── Pages de regroupement : organisme, région, grade ─────────────────────────

export function hubContests(contests: ContestRow[], today: string): HubContest[] {
  return contests
    .map((c) =>
      toHubContest(
        {
          slug: c.slug,
          status: c.status,
          stage: c.stage || null,
          title_fr: c.title_fr,
          title_ar: c.title_ar,
          title_original: c.title_original,
          admin_fr: c.administrations?.name_fr || c.source_org || '',
          admin_ar: c.administrations?.name_ar || '',
          grade_fr: c.grade_fr,
          region_fr: c.region_fr,
          positions: c.positions,
          deadline_date: c.deadline_date,
          publication_date: c.publication_date,
          published_at: c.published_at,
          diploma_fr: c.diploma_fr,
          posts: c.contest_positions || [],
        },
        today,
      ),
    )
    .filter((x): x is HubContest => !!x);
}

// Une seule construction par lot de données (les fiches et le sitemap la réutilisent).
let hubsMemo: { src: ContestRow[]; today: string; hubs: Record<HubKind, Map<string, Hub>> } | null = null;
export function hubsFor(contests: ContestRow[], today: string): Record<HubKind, Map<string, Hub>> {
  if (hubsMemo && hubsMemo.src === contests && hubsMemo.today === today) return hubsMemo.hubs;
  const hubs = buildHubs(hubContests(contests, today));
  hubsMemo = { src: contests, today, hubs };
  return hubs;
}

const HUB_STATE: Record<HubContest['state'], Record<Lang, string>> = {
  open: { fr: 'Candidatures ouvertes', ar: 'الترشيح مفتوح' },
  published: { fr: 'Publié', ar: 'منشور' },
  closed: { fr: 'Clôturé', ar: 'منتهي' },
  results: { fr: 'Résultats publiés', ar: 'النتائج منشورة' },
  cancelled: { fr: 'Annulé', ar: 'ملغى' },
};

function hubLi(c: HubContest, lang: Lang, deadlineLabel: string, showAdmin: boolean) {
  const bits = [showAdmin ? (lang === 'ar' ? c.adminAr : c.adminFr) : '', HUB_STATE[c.state][lang], c.deadline ? `${deadlineLabel} : ${hubDate(c.deadline, lang)}` : '', c.positions ? (lang === 'ar' ? `${c.positions} ${c.positions > 1 ? 'مناصب' : 'منصب'}` : `${c.positions} poste${c.positions > 1 ? 's' : ''}`) : '']
    .filter(Boolean);
  return `<li>${link(`/concours/${encodeURIComponent(c.slug)}`, hubShortTitle(c, lang), lang)} <span class="muted">— ${esc(bits.join(' · '))}</span></li>`;
}

const hubPrepMatch = (folders: FolderRow[]) => {
  const terms = folders.map((f) => ({ slug: f.slug, matchTerms: f.match_terms }));
  return (c: HubContest) => prepFolderSlugsFor({ title: c.titleFr, grade: c.grade, admin: c.adminFr }, terms);
};

/** Dossiers de préparation d'une page de regroupement (dossiers publiés et non vides seulement). */
export function hubPrepFolders(hub: Hub, folders: FolderRow[], sets: QcmSetRow[]): FolderRow[] {
  return hubPrepSlugs(hub, hubPrepMatch(folders), 6)
    .map((slug) => folders.find((f) => f.slug === slug))
    .filter((f): f is FolderRow => !!f && sets.some((s) => s.folder_slug === f.slug && hasContent(s)))
    .slice(0, 4);
}

export function renderHub(lang: Lang, kind: HubKind, slug: string | null, base: string, contests: ContestRow[], folders: FolderRow[], sets: QcmSetRow[], today: string): Page | null {
  const t = L[lang];
  const hubs = hubsFor(contests, today);
  const indexCrumb = { href: HUB_INDEX[kind], text: HUB_INDEX_LABEL[kind][lang] };
  if (!slug) {
    const v = hubIndexView(kind, hubs, lang, today);
    const crumbs = [{ href: '/', text: t.home }, { href: '/concours', text: t.contests }, indexCrumb];
    const others = HUB_KINDS.filter((k) => k !== kind).map((k) => link(HUB_INDEX[k], HUB_INDEX_LABEL[k][lang], lang)).join(' · ');
    const items = v.list
      .map((h) => `<li>${link(hubPath(kind, h.slug), h.name, lang)} <span class="muted">— ${esc(lang === 'ar' ? `${h.count} مباراة${h.open ? ` · ${h.open} مفتوحة` : ''}` : `${h.count} concours${h.open ? ` · ${h.open} ouvert${h.open > 1 ? 's' : ''}` : ''}`)}</span></li>`)
      .join('');
    const body = frame(lang, crumbs.map((c, i) => (i === crumbs.length - 1 ? { text: c.text } : c)), `<h1>${esc(v.h1)}</h1><p>${esc(v.description)}</p><ul>${items}</ul><p>${others}</p>`);
    return { status: 200, lang, title: v.title, description: truncate(v.description, 158), path: v.path, indexable: v.list.length > 0, jsonLd: [breadcrumbLd(base, lang, crumbs)], body };
  }
  const hub = hubs[kind].get(slug);
  if (!hub) return null;
  const v = hubView(hub, hubs, lang, today);
  const crumbs = [{ href: '/', text: t.home }, { href: '/concours', text: t.contests }, indexCrumb, { href: v.path, text: hub.name[lang] || hub.name.fr }];
  const showAdmin = kind !== 'organisme';
  const facts = `<dl>${v.facts.map((f) => `<dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd>`).join('')}</dl>`;
  const openHtml = `<h2>${esc(v.labels.open)} (${v.open.length})</h2>${v.open.length ? `<ul>${v.open.map((c) => hubLi(c, lang, v.labels.deadline, showAdmin)).join('')}</ul>` : `<p>${esc(v.labels.none)}</p>`}`;
  const recentHtml = v.recent.length ? `<h2>${esc(v.labels.recent)}</h2><ul>${v.recent.map((c) => hubLi(c, lang, v.labels.deadline, showAdmin)).join('')}</ul>` : '';
  const prep = hubPrepFolders(hub, folders, sets);
  const prepHtml = prep.length
    ? `<h2>${esc(v.labels.prep)}</h2><ul>${prep.map((f) => `<li>${link(`/preparation/${encodeURIComponent(f.slug)}`, folderTitle(f, lang), lang)}</li>`).join('')}</ul>`
    : `<p>${link('/preparation', v.labels.prep, lang)}</p>`;
  const relHtml = v.related.length
    ? `<h2>${esc(v.labels.related)}</h2><ul>${v.related.map((r) => `<li>${link(hubPath(r.kind, r.slug), r.name, lang)}</li>`).join('')}</ul>`
    : '';
  const faqHtml = `<h2>${esc(v.labels.faq)}</h2>${v.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}`;
  const all = `<p>${HUB_KINDS.map((k) => link(HUB_INDEX[k], HUB_INDEX_LABEL[k][lang], lang)).join(' · ')}</p>`;
  const body = frame(
    lang,
    crumbs.map((c, i) => (i === crumbs.length - 1 ? { text: c.text } : c)),
    `<h1>${esc(v.h1)}</h1>${v.intro.map((x) => `<p>${esc(x)}</p>`).join('')}${facts}${openHtml}${prepHtml}${recentHtml}${relHtml}${faqHtml}${all}`,
  );
  const jsonLd: object[] = [
    breadcrumbLd(base, lang, crumbs),
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: v.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];
  if (v.open.length)
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: v.labels.open,
      itemListElement: v.open.slice(0, 20).map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: base + withLangPath(`/concours/${encodeURIComponent(c.slug)}`, lang), name: hubShortTitle(c, lang) })),
    });
  return { status: 200, lang, title: `${truncate(v.title, 66)} | KounKour`, description: truncate(v.description, 158), path: v.path, indexable: v.indexable, jsonLd, body };
}

/** Liens d'une fiche vers ses pages de regroupement indexables (organisme, grades, régions). */
export function hubLinksFor(c: ContestRow, contests: ContestRow[], today: string, lang: Lang): { href: string; text: string }[] {
  const hc = hubContests([c], today)[0];
  return hc ? hubLinksOf(hc, hubsFor(contests, today), lang) : [];
}

// ─── Tests psychotechniques interactifs (français) ───────────────────────────
const LEVEL_FR = { facile: 'facile', moyen: 'moyen', difficile: 'difficile' } as const;
const PSY_SSR_CSS = `<style>${PSY_CSS}.psy-ex{border:1px solid #F1E5EC;border-radius:16px;padding:14px;margin:14px 0;background:#fff}.psy-ex-fig{margin:10px 0}.psy-ex-opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;margin:10px 0}.psy-ex-opts>div{border:2px solid #EDE6EF;border-radius:14px;padding:8px 6px 6px;display:flex;flex-direction:column;align-items:center;gap:4px}.psy-ex-opts>div>b{font-size:12px;color:#8E8694;align-self:flex-start;text-transform:uppercase}.psy-ex details{background:#F4FBF6;border-radius:12px;padding:8px 12px}.psy-ex summary{cursor:pointer;font-weight:700;color:#1F8A4C}.psy-cats{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;padding:0;list-style:none}.psy-cats li{border:1px solid #F1E5EC;border-radius:14px;padding:12px;margin:0}</style>`;

function psyExample(q: PsyQuestion, uid: string, n: number): string {
  const right = q.options.find((o) => o.id === q.correct_option_id)!;
  return `<div class="psy-ex"><h3>Exemple ${n} (niveau ${LEVEL_FR[q.difficulty]}, ${q.time_limit} s)</h3><p><strong>${esc(q.prompt)}</strong></p><div class="psy-ex-fig">${questionHtml(q, uid)}</div><div class="psy-ex-opts">${q.options
    .map((o) => `<div><b>${o.id}</b>${optionHtml(q, o.value, `${uid}-${o.id}`)}</div>`)
    .join('')}</div><details><summary>Voir la réponse : ${right.id.toUpperCase()}</summary><div class="psy-ex-fig">${questionHtml(q, `${uid}r`, true)}</div><p>${esc(q.explanation)}</p></details></div>`;
}
const psyQuizLd = (name: string, about: string, qs: PsyQuestion[]) => ({
  '@context': 'https://schema.org',
  '@type': 'Quiz',
  name,
  about: { '@type': 'Thing', name: about },
  inLanguage: 'fr',
  isAccessibleForFree: true,
  learningResourceType: 'Practice problem',
  hasPart: qs.map((q) => ({
    '@type': 'Question',
    eduQuestionType: 'Multiple choice',
    text: q.prompt,
    acceptedAnswer: { '@type': 'Answer', text: `Réponse ${q.correct_option_id.toUpperCase()}`, answerExplanation: { '@type': 'Comment', text: q.explanation } },
  })),
});

export function renderPsyTrain(slug: string | null, base: string): Page | null {
  const doc: PsyCatDoc | null = slug ? psyCatBySlug(slug) : null;
  if (slug && !doc) return null;
  const lang: Lang = 'fr';
  const path = psyTrainPath(doc?.slug);
  const crumbs: { href: string; text: string }[] = [
    { href: '/', text: L.fr.home },
    { href: '/preparation', text: L.fr.prep },
    { href: PSYCHO_INDEX_PATH, text: 'Tests psychotechniques' },
    { href: PSY_TRAIN_PATH, text: 'En ligne' },
  ];
  if (doc) crumbs.push({ href: path, text: doc.name });
  const faq = doc ? doc.faq : PSY_HUB.faq;
  const faqHtml = `<h2>Questions fréquentes</h2>${faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}`;
  const note = `<p class="muted">Exercices d'entraînement générés par KounKour sur les formats classiques des tests psychotechniques : ce ne sont pas les tests officiels des recruteurs.</p>`;
  const recruiters = `<h2>Tests psychotechniques par recruteur</h2><ul>${PSYCHO_RECRUITERS.map((r) => `<li>${link(psychoPath(r.slug), `Tests psychotechniques ${r.name.fr}`, lang)}</li>`).join('')}<li>${link(`/preparation/${PSY_FOLDER}`, 'Séries QCM psychotechniques corrigées', lang)}</li></ul>`;
  let inner: string;
  let qs: PsyQuestion[];
  if (doc) {
    // Exemples fixes (même graine à chaque rendu) : un par niveau.
    qs = (['facile', 'moyen', 'difficile'] as const).map((l, i) => generate(doc.cat, `seo-${doc.slug}-${i}`, l));
    const others = PSY_CATS.filter((c) => c.cat !== doc.cat);
    inner =
      `<h1>${esc(doc.h1)}</h1><p>${esc(doc.intro)}</p>` +
      `<p><strong>${link(path, `Commencer l'entraînement : 10 questions chronométrées, 3 niveaux`, lang)}</strong></p>` +
      `<h2>${esc(doc.method.title)}</h2><ol>${doc.method.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` +
      `<h2>3 exemples corrigés</h2>${qs.map((q, i) => psyExample(q, `s${i}`, i + 1)).join('')}` +
      `<h2>Conseils</h2><ul>${doc.tips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` +
      faqHtml +
      `<h2>Autres tests psychotechniques en ligne</h2><ul>${others.map((c) => `<li>${link(psyTrainPath(c.slug), c.name, lang)} <span class="muted">— ${esc(c.tagline)}</span></li>`).join('')}</ul>` +
      recruiters +
      note;
  } else {
    qs = PSY_CATS.map((c, i) => generate(c.cat, `seo-hub-${i}`, 'moyen'));
    inner =
      `<h1>${esc(PSY_HUB.h1)}</h1><p>${esc(PSY_HUB.intro)}</p>` +
      `<h2>Les 6 familles d'exercices</h2><ul class="psy-cats">${PSY_CATS.map((c) => `<li><strong>${link(psyTrainPath(c.slug), c.name, lang)}</strong><br><span class="muted">${esc(c.tagline)}</span></li>`).join('')}</ul>` +
      `<h2>Un exemple corrigé par famille</h2>${qs.map((q, i) => psyExample(q, `h${i}`, i + 1)).join('')}` +
      faqHtml +
      recruiters +
      note;
  }
  const jsonLd: object[] = [
    breadcrumbLd(base, lang, crumbs),
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    psyQuizLd(doc ? doc.h1 : PSY_HUB.h1, doc ? doc.name : 'Tests psychotechniques', qs),
  ];
  const body = frame(lang, crumbs.map((c, i) => (i === crumbs.length - 1 ? { text: c.text } : c)), PSY_SSR_CSS + inner);
  return { status: 200, lang, title: `${truncate(doc ? doc.title : PSY_HUB.title, 70)} | KounKour`, description: truncate(doc ? doc.description : PSY_HUB.description, 158), path, indexable: true, jsonLd, body, frOnly: true };
}

export function renderPrivate(lang: Lang, path: string): Page {
  return { status: 200, lang, title: 'KounKour', description: '', path, indexable: false, body: '' };
}

export function renderNotFound(lang: Lang, path: string): Page {
  const t = L[lang];
  const h1 = lang === 'ar' ? 'الصفحة غير موجودة' : 'Page introuvable';
  return { status: 404, lang, title: `${h1} | KounKour`, description: '', path, indexable: false, body: frame(lang, [{ href: '/', text: t.home }, { text: h1 }], `<h1>${esc(h1)}</h1>`) };
}

// ─── Document complet ────────────────────────────────────────────────────────

const OG_IMAGE = '/images/og-kounkour.jpg'; // 1200 × 630, logo + promesse du site (aperçu Facebook / WhatsApp)

export function headTags(p: Page, base: string): string {
  const self = base + withLangPath(p.path, p.lang);
  const tags = [
    `<title>${esc(p.title)}</title>`,
    p.description ? `<meta name="description" content="${esc(p.description)}" />` : '',
    `<meta name="robots" content="${p.indexable ? 'index,follow' : 'noindex,follow'}" />`,
  ];
  // Vérification de propriété (Google Search Console, Bing Webmaster Tools) : codes fournis par le propriétaire.
  if (process.env.GOOGLE_SITE_VERIFICATION) tags.push(`<meta name="google-site-verification" content="${esc(process.env.GOOGLE_SITE_VERIFICATION)}" />`);
  if (process.env.BING_SITE_VERIFICATION) tags.push(`<meta name="msvalidate.01" content="${esc(process.env.BING_SITE_VERIFICATION)}" />`);
  if (p.indexable) {
    tags.push(
      `<link rel="canonical" href="${esc(self)}" />`,
      `<link rel="alternate" hreflang="fr" href="${esc(base + p.path)}" />`,
      p.frOnly ? '' : `<link rel="alternate" hreflang="ar" href="${esc(base + withLangPath(p.path, 'ar'))}" />`,
      `<link rel="alternate" hreflang="x-default" href="${esc(base + p.path)}" />`
    );
  }
  tags.push(
    `<meta property="og:site_name" content="KounKour" />`,
    `<meta property="og:title" content="${esc(p.title)}" />`,
    p.description ? `<meta property="og:description" content="${esc(p.description)}" />` : '',
    `<meta property="og:type" content="${p.ogType || 'website'}" />`,
    `<meta property="og:url" content="${esc(self)}" />`,
    `<meta property="og:locale" content="${p.lang === 'ar' ? 'ar_MA' : 'fr_MA'}" />`,
    `<meta property="og:image" content="${esc(p.image && /^https:\/\//.test(p.image) ? p.image : base + OG_IMAGE)}" />`,
    p.image && /^https:\/\//.test(p.image) ? '' : `<meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`
  );
  for (const ld of p.jsonLd || []) {
    const filled = JSON.parse(JSON.stringify(ld).replace(/"url":""/g, `"url":${JSON.stringify(base + '/')}`));
    tags.push(`<script type="application/ld+json">${JSON.stringify(filled).replace(/</g, '\\u003c')}</script>`);
  }
  return tags.filter(Boolean).join('\n    ');
}

// Balise Google Analytics (aussi dans index.html) : ajoutée par le serveur si le gabarit
// en cache ne l'a pas encore. Les pages vues sont envoyées par l'application.
// Google AdSense : même compte que Bloomzein (fichier public/ads.txt).
const ADSENSE_TAG = `    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8156754023993120" crossorigin="anonymous"></script>
`;
const GA_TAG = `    <!-- Google tag (gtag.js) : les pages vues sont envoyées par l'application (src/lib/analytics.ts),
         hors robots et hors espace admin ; aucun signal publicitaire. -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-YK6392SLTQ"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-YK6392SLTQ', { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
    </script>
`;

// Injecte la page dans le HTML de l'application (app.html construit par Vite).
export function renderDocument(template: string, p: Page, base: string): string {
  const cleaned = template
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+(name|property)="(description|robots|og:[^"]*|twitter:[^"]*)"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="(canonical|alternate)"[^>]*>\s*/gi, '');
  const withGa0 = cleaned.includes('googletagmanager.com/gtag/js') ? cleaned : cleaned.replace(/(<meta charset="UTF-8"\s*\/?>\n)/i, `$1${GA_TAG}`);
  // AdSense seulement sur une page de contenu complète (même règle que l'application).
  const bodyText = p.body.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
  const ads = p.status === 200 && p.indexable && !p.redirect && !p.noAds && adsAllowed(p.path, bodyText);
  const withGa = !ads || withGa0.includes('adsbygoogle.js') ? withGa0 : withGa0.replace(/(<meta charset="UTF-8"\s*\/?>\n)/i, `$1${ADSENSE_TAG}`);
  return withGa
    .replace(/<html[^>]*>/i, `<html lang="${p.lang}" dir="${p.lang === 'ar' ? 'rtl' : 'ltr'}">`)
    .replace(/<\/head>/i, `    ${headTags(p, base)}\n  </head>`)
    .replace(/<div id="root"><\/div>/i, `<div id="root">${p.body}</div>`);
}

// Repli si app.html ne peut pas être lu : même application, chargée par ses noms
// de fichiers fixes (vite.config.ts, vérifiés par scripts/postbuild-vercel.mjs).
export function fallbackTemplate(): string {
  return `<!doctype html>
<html lang="fr" dir="ltr">
  <head>
    <meta charset="UTF-8" />
${GA_TAG}    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
    <link rel="manifest" href="/manifest.webmanifest" />
    <meta name="theme-color" content="#8D174B" />
    <link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32.png" />
    <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-title" content="KounKour" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <script type="module" crossorigin src="/assets/app.js"></script>
    <link rel="stylesheet" crossorigin href="/assets/app.css">
  </head>
  <body class="bg-[#FFFDFE] text-[#242126] antialiased selection:bg-[#8D174B]/15 selection:text-[#8D174B]">
    <div id="root"></div>
  </body>
</html>`;
}

export function renderRobots(base: string): string {
  return ['User-agent: *', 'Allow: /', 'Disallow: /admin', 'Disallow: /profil', 'Disallow: /api/', '', `Sitemap: ${base}/sitemap.xml`, ''].join('\n');
}

export function renderSitemap(base: string, contests: ContestRow[], folders: FolderRow[], sets: QcmSetRow[], today = todayMorocco()): string {
  const urls: { loc: string; lastmod?: string }[] = [{ loc: '/' }, { loc: '/concours' }, { loc: '/preparation' }, { loc: '/communaute' }, { loc: LEGAL_PATH.privacy }, { loc: LEGAL_PATH.terms }, { loc: LEGAL_PATH.about }, { loc: LEGAL_PATH.contact }, { loc: GUIDES_PATH }, ...GUIDES.map((g) => ({ loc: guidePath(g.slug), lastmod: g.updatedAt }))];
  for (const c of contests) if (contestIndexable(c, today)) urls.push({ loc: `/concours/${encodeURIComponent(c.slug)}`, lastmod: (c.updated_at || '').slice(0, 10) || undefined });
  for (const f of folders) if ((isPsyFolder(f.slug) ? sets.some((s) => s.folder_slug === f.slug) : folderIndexable(sets.filter((s) => s.folder_slug === f.slug)))) urls.push({ loc: `/preparation/${encodeURIComponent(f.slug)}` });
  // Pas de lastmod pour les QCM : aucune date de modification fiable n'est stockée.
  for (const s of sets) if (hasContent(s)) urls.push({ loc: `/preparation/qcm/${encodeURIComponent(s.slug)}` });
  urls.push({ loc: PSYCHO_INDEX_PATH }, ...PSYCHO_RECRUITERS.map((r) => ({ loc: psychoPath(r.slug) })));
  urls.push({ loc: PSY_TRAIN_PATH }, ...PSY_CATS.map((c) => ({ loc: psyTrainPath(c.slug) })));
  // Pages de regroupement : seulement celles qui ont assez de concours pour être indexées.
  const hubs = hubsFor(contests, today);
  for (const kind of HUB_KINDS) {
    const list = [...hubs[kind].values()].filter(hubIndexable);
    if (!list.length) continue;
    urls.push({ loc: HUB_INDEX[kind] });
    for (const h of list) urls.push({ loc: hubPath(kind, h.slug), lastmod: h.contests.map((c) => c.published || '').sort().pop() || undefined });
  }
  const x = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${x(base + u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
    .join('\n')}\n</urlset>\n`;
}

// ─── Guides de préparation (contenu éditorial KounKour, français et arabe) ──

export function renderGuide(lang: Lang, slug: string | null): Page | null {
  const t = L[lang];
  const ar = lang === 'ar';
  const gl = ar ? 'أدلة التحضير' : 'Guides';
  if (!slug) {
    const h1 = ar ? 'أدلة التحضير للمباريات' : 'Guides de préparation aux concours';
    const desc = ar
      ? 'أدلة عملية لتفهم مباريات الوظيفة العمومية بالمغرب، وتُعدّ ملف ترشيحك، وتستعد للاختبار الكتابي والشفوي.'
      : 'Des guides pratiques pour comprendre les concours de la fonction publique marocaine, préparer son dossier de candidature et réussir l’écrit et l’oral.';
    const inner = `<h1>${esc(h1)}</h1><p>${esc(desc)}</p><ul>${GUIDES.map((g) => `<li>${link(guidePath(g.slug), guideText(g, lang).title, lang)}<p>${esc(guideText(g, lang).description)}</p></li>`).join('')}</ul>`;
    return { status: 200, lang, title: `${h1} | ${ar ? 'كونكور' : 'KounKour'}`, description: truncate(desc, 158), path: GUIDES_PATH, indexable: true, body: frame(lang, [{ href: '/', text: t.home }, { href: '/preparation', text: t.prep }, { text: gl }], inner) };
  }
  const g = findGuide(slug);
  if (!g) return null;
  const tx = guideText(g, lang);
  const sections = tx.sections
    .map((s) => `<h2>${esc(s.title)}</h2>${(s.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join('')}${s.bullets ? `<ul>${s.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}`)
    .join('');
  const date = g.updatedAt.split('-').reverse().join('/');
  const meta = ar ? `آخر تحديث: ${date} · تحرير كونكور` : `Mis à jour le ${date} · Rédaction KounKour`;
  const inner = `<h1>${esc(tx.title)}</h1><p>${esc(tx.description)}</p><p class="muted">${esc(meta)}</p>${sections}<ul>${tx.links.map((l) => `<li>${link(l.href, l.text, lang)}</li>`).join('')}</ul>`;
  const jsonLd = [{ '@context': 'https://schema.org', '@type': 'Article', headline: tx.title, description: tx.description, inLanguage: lang, dateModified: g.updatedAt, author: { '@type': 'Organization', name: 'KounKour' }, publisher: { '@type': 'Organization', name: 'KounKour' } }];
  return { status: 200, lang, title: `${truncate(tx.title, 62)} | ${ar ? 'كونكور' : 'KounKour'}`, description: truncate(tx.description, 158), path: guidePath(g.slug), indexable: true, ogType: 'article', jsonLd, body: frame(lang, [{ href: '/', text: t.home }, { href: '/preparation', text: t.prep }, { href: GUIDES_PATH, text: gl }, { text: tx.title }], inner) };
}
