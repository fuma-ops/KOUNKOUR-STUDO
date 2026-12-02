// Conseils KounKour propres à une fiche concours, déduits uniquement des données de la fiche
// (date limite, mode de dépôt, diplôme, âge, épreuves) : aucune règle inventée. Partagé par
// le rendu serveur (api/_lib/seo.ts) et l'application (ContestTips) pour un contenu identique.
import { splitSummary } from './contestSummary.ts';

export interface TipsInput {
  summaryFr: string;
  deadlineISO: string | null; // AAAA-MM-JJ
  today: string; // AAAA-MM-JJ (jour local au Maroc)
  hasDiploma?: boolean;
  cancelled?: boolean;
}

export function contestTips(x: TipsInput, lang: 'fr' | 'ar'): string[] {
  const fr = lang === 'fr';
  const sum = splitSummary(x.summaryFr || '');
  const part = (k: string) => sum.parts.find((p) => p.key === k)?.body || '';
  const cand = part('Candidature').toLowerCase();
  const ep = part('Épreuves').toLowerCase();
  const tips: string[] = [];
  const left =
    x.deadlineISO && x.deadlineISO >= x.today
      ? Math.round((Date.parse(`${x.deadlineISO}T12:00:00Z`) - Date.parse(`${x.today}T12:00:00Z`)) / 86400000)
      : -1;
  // Concours annulé ou date limite passée : plus de conseils de candidature.
  if (x.cancelled || (x.deadlineISO && x.deadlineISO < x.today)) return [];
  if (left >= 0)
    tips.push(
      fr
        ? `${left === 0 ? 'C’est le dernier jour' : `Il reste ${left} jour${left > 1 ? 's' : ''}`} avant la date limite : n’attendez pas la dernière heure, les sites de dépôt sont souvent saturés les derniers jours.`
        : `${left === 0 ? 'اليوم هو آخر أجل' : `تبقى ${left} ${left > 10 || left === 1 ? 'يوما' : 'أيام'}`} قبل آخر أجل: لا تنتظر اللحظة الأخيرة، فمواقع الإيداع تكون غالبا مكتظة في الأيام الأخيرة.`
    );
  if (/en ligne|site|plateforme|électronique|e-recrutement|portail/.test(cand))
    tips.push(
      fr
        ? 'Dépôt en ligne : créez votre compte sur le site indiqué dès maintenant, préparez des scans PDF lisibles de chaque pièce et gardez la confirmation (capture ou e-mail) de votre candidature.'
        : 'الإيداع عبر الإنترنت: أنشئ حسابك في الموقع المشار إليه من الآن، وجهز نسخا ممسوحة واضحة بصيغة PDF لكل وثيقة، واحتفظ بتأكيد الترشيح (لقطة شاشة أو بريد إلكتروني).'
    );
  else if (/poste|courrier|recommandé|bureau d.ordre|dépôt direct|déposé/.test(cand))
    tips.push(
      fr
        ? 'Dépôt papier : vérifiez dans l’avis si c’est la date d’envoi ou la date de réception qui compte, envoyez en recommandé ou déposez contre récépissé, et gardez une copie complète du dossier.'
        : 'الإيداع الورقي: تحقق في الإعلان هل العبرة بتاريخ الإرسال أم بتاريخ التوصل، وأرسل الملف بالبريد المضمون أو أودعه مقابل وصل، واحتفظ بنسخة كاملة منه.'
    );
  if (part('Diplôme') || x.hasDiploma)
    tips.push(
      fr
        ? 'Comparez l’intitulé exact de votre diplôme avec celui demandé : une spécialité voisine est souvent refusée. En cas de doute, posez la question à l’administration avant la date limite.'
        : 'قارن التسمية الدقيقة لشهادتك مع الشهادة المطلوبة: التخصص القريب يرفض في الغالب. وعند الشك، اسأل الإدارة قبل آخر أجل.'
    );
  if (part('Âge')) tips.push(fr ? 'Calculez votre âge à la date fixée par l’avis, pas à la date du dépôt.' : 'احسب سنك في التاريخ الذي يحدده الإعلان، وليس في تاريخ الإيداع.');
  if (/écrit|epreuve écrite|épreuve écrite|qcm|dissertation|rédaction/.test(ep))
    tips.push(
      fr
        ? 'Pour l’écrit, entraînez-vous en temps limité sur des sujets du même métier : la gestion du temps fait souvent la différence.'
        : 'بالنسبة للكتابي، تدرب في وقت محدد على مواضيع من نفس المهنة: تدبير الوقت هو ما يصنع الفرق غالبا.'
    );
  tips.push(
    fr
      ? 'Après le dépôt, suivez la publication des listes de candidats convoqués et des résultats sur emploi-public.ma : dans la plupart des avis, cette publication vaut convocation.'
      : 'بعد الإيداع، تتبع نشر لوائح المترشحين المدعوين والنتائج على بوابة emploi-public.ma: في أغلب الإعلانات يعتبر هذا النشر بمثابة استدعاء.'
  );
  return tips.length >= 2 ? tips : [];
}
