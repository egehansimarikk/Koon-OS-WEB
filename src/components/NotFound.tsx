import type { Translations } from '../i18n/translations';
import { RouteLink, type Navigate } from './RouteLink';

interface NotFoundProps {
  t: Translations['notFound'];
  onNavigate: Navigate;
}

export function NotFound({ t, onNavigate }: NotFoundProps) {
  return (
    <main className="container-page flex min-h-[60vh] flex-col items-start justify-center py-20">
      <h1 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">{t.title}</h1>
      <p className="mt-3 text-[17px] text-on-surface-variant">{t.description}</p>
      <RouteLink to="/" onNavigate={onNavigate} className="btn btn-filled mt-7">
        {t.cta}
      </RouteLink>
    </main>
  );
}
