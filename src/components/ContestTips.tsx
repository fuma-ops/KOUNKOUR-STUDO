// « Les conseils KounKour pour ce concours » dans la fiche (même contenu que le rendu serveur :
// src/utils/contestTips.ts), suivis des guides KounKour.
import { Lightbulb } from 'lucide-react';
import type { Contest } from '../types';
import { contestTips } from '../utils/contestTips';
import { GUIDES, guidePath } from '../content/guides';

const todayMa = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Casablanca' }).format(new Date());

export function ContestTips({ contest, language }: { contest: Contest; language: 'fr' | 'ar' }) {
  const tips = contestTips(
    {
      summaryFr: contest.overviewSummary?.fr || '',
      deadlineISO: contest.deadlineISO || null,
      today: todayMa(),
      hasDiploma: !!contest.posts?.some((p) => p.diploma),
      cancelled: contest.status === 'closed' || contest.status === 'results',
    },
    language
  );
  if (!tips.length) return null;
  const fr = language === 'fr';
  return (
    <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 sm:p-5" dir={fr ? 'ltr' : 'rtl'}>
      <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
        <Lightbulb className="h-5 w-5 text-amber-500" aria-hidden />
        {fr ? 'Les conseils KounKour pour ce concours' : 'نصائح كونكور لهذه المباراة'}
      </h3>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
        {tips.map((t) => (
          <li key={t} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden />
            <span>{t}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs font-semibold text-slate-500">{fr ? 'Pour aller plus loin, nos guides :' : 'للمزيد، دلائلنا:'}</p>
      <ul className="mt-1 space-y-1 text-sm">
        {GUIDES.slice(0, 4).map((g) => (
          <li key={g.slug}>
            <a className="text-emerald-700 underline-offset-2 hover:underline" href={guidePath(g.slug)}>
              {fr ? g.title : g.ar.title}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
