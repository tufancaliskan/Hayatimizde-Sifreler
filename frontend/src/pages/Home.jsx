import { TopicCard } from '../components/education/TopicCard'
import { dailyLifeTopics } from '../data/dailyLifeTopics'

/** Yerel geliştirme: public/videos/ | Canlı: Vercel env (VITE_STREET_VIDEO_URL) */
const STREET_VIDEO =
  import.meta.env.VITE_STREET_VIDEO_URL || '/videos/sokak-roportaji.mp4'
const STREET_VIDEO_POSTER =
  import.meta.env.VITE_STREET_VIDEO_POSTER || '/videos/sokak-roportaji-kapak.png'

/** Landing page — hero → video → eğitim */
export default function Home() {
  return (
    <div className="space-y-12 sm:space-y-14">
      {/* Hero */}
      <section className="page-container pt-8 pb-0 sm:pt-10">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-brand-light">
            Bilgi Sistemleri · Üniversite Projesi
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-wide text-brand-cream sm:text-4xl lg:text-5xl">
            Hayatımızdaki{' '}
            <span className="text-brand-light">şifreler</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-brand-light sm:text-base">
            Bilgi Sistemleri dersi kapsamında hazırlanan bu platform, kriptografinin günlük
            hayattaki önemini anlatır ve şifre güvenliğinizi oyunlarımızla denemenize
            olanak tanır.
          </p>
        </div>
      </section>

      {/* Sokak röportajı */}
      <section className="page-container">
        <div className="text-center">
          <h2 className="section-title">Sokak Röportajı</h2>
          <p className="section-subtitle mx-auto max-w-lg">
            Ekibimizin sokak röportajı videosu.
          </p>
        </div>
        <div className="mx-auto mt-6 max-w-3xl overflow-hidden rounded-xl border border-brand-mid bg-brand-mid/20 border-glow sm:max-w-4xl">
          <div className="relative aspect-video w-full bg-brand-dark">
            <video
              className="absolute inset-0 h-full w-full object-contain"
              controls
              preload="metadata"
              playsInline
              poster={STREET_VIDEO_POSTER}
            >
              <source src={STREET_VIDEO} type="video/mp4" />
              Tarayıcınız video oynatmayı desteklemiyor.
            </video>
          </div>
        </div>
      </section>

      {/* Günlük hayatta kriptografi */}
      <section id="gunluk-hayat" className="page-container scroll-mt-20 pb-16 sm:pb-20">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-brand-light">
            Eğitim Modülü
          </p>
          <h2 className="section-title mt-2">Günlük Hayatta Kriptografi</h2>
          <p className="section-subtitle mx-auto max-w-xl">
            Her gün kullandığınız teknolojilerin arkasındaki şifreleme mantığı.
          </p>
        </div>

        <div className="mt-8 space-y-5">
          {dailyLifeTopics.map((topic) => (
            <TopicCard key={topic.title} topic={topic} />
          ))}
        </div>
      </section>
    </div>
  )
}
