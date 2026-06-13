import PasswordCalculator from '../components/tools/PasswordCalculator'
import CaesarCipherGame from '../components/tools/CaesarCipherGame'
import PhishingGame from '../components/tools/PhishingGame'

/** Interactive tools page — FastAPI-powered calculators & games */
export default function Tools() {
  return (
    <div className="page-container py-12 sm:py-16">
      <header className="mb-12 text-center">
        <h1 className="section-title">Oyunlar</h1>
        <p className="section-subtitle text-center mx-auto max-w-xl">
          Şifre analizi, klasik şifreleme ve sosyal mühendislik simülasyonu.
        </p>
      </header>

      <div className="space-y-10">
        <div id="sifre">
          <PasswordCalculator />
        </div>
        <CaesarCipherGame />
        <PhishingGame />
      </div>
    </div>
  )
}
