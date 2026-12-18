interface NotFoundProps {
  lang: 'en' | 'tr';
  onHome: () => void;
}

export function NotFound({ lang, onHome }: NotFoundProps) {
  const tr = lang === 'tr';
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <p className="animate-float font-display text-7xl font-extrabold text-indigo-400/90">404</p>
      <h1 className="mt-3 font-display text-4xl font-bold text-zinc-100">
        {tr ? 'Sayfa bulunamadı' : 'Page not found'}
      </h1>
      <p className="mt-3 text-zinc-400">
        {tr
          ? 'Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.'
          : 'The page you are looking for may have moved or never existed.'}
      </p>
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onHome();
        }}
        className="mt-8 rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-400"
      >
        {tr ? 'Ana sayfaya dön' : 'Back to home'}
      </a>
    </main>
  );
}
