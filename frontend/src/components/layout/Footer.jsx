export default function Footer() {
  return (
    <footer className="mt-auto border-t border-brand-mid/50 bg-brand-mid/20">
      <div className="page-container py-8 text-center">
        <img src="/favicon.svg" alt="" className="mx-auto h-10 w-10 opacity-80" aria-hidden />
        <p className="mt-3 text-sm text-brand-light">
          Bilgi Sistemleri — Üniversite Projesi · Kriptografi Eğitim Platformu
        </p>
        <p className="mt-1 font-mono text-xs text-brand-light/70">
          React + Tailwind · FastAPI · Stateless API
        </p>
      </div>
    </footer>
  )
}
