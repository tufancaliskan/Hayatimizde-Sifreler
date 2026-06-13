import { useState } from 'react'
import { analyzePassword } from '../../api/client'
import Button from '../ui/Button'

const STRENGTH_LABELS = {
  very_weak: { text: 'Çok Zayıf', color: 'text-brand-danger' },
  weak: { text: 'Zayıf', color: 'text-orange-400' },
  fair: { text: 'Orta', color: 'text-yellow-400' },
  strong: { text: 'Güçlü', color: 'text-brand-light' },
  very_strong: { text: 'Çok Güçlü', color: 'text-brand-cream' },
}

/**
 * Password strength meter + brute-force time from FastAPI.
 */
export default function PasswordCalculator() {
  const [password, setPassword] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleAnalyze(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const data = await analyzePassword(password)
      setResult(data)
    } catch (err) {
      setError(err.message)
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  const strength = result ? STRENGTH_LABELS[result.strength] : null

  return (
    <section className="rounded-xl border border-brand-mid bg-brand-mid/25 p-6 sm:p-8">
      <h2 className="font-display text-xl font-bold text-brand-cream sm:text-2xl">
        Şifre Gücü & Kaba Kuvvet Hesaplayıcı
      </h2>
      <p className="mt-2 text-sm text-brand-light">
        Tahmini kırılma süresi, saniyede{' '}
        <span className="font-mono text-brand-cream">10 milyar</span> deneme varsayımına dayanır.
      </p>

      <form onSubmit={handleAnalyze} className="mt-6 space-y-4">
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-brand-cream">
            Şifrenizi girin
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Örn: Gizli#Sifre2024!"
            className="mt-2 w-full rounded-lg border border-brand-mid bg-brand-dark px-4 py-3 font-mono text-sm text-brand-cream outline-none transition placeholder:text-brand-light/50 focus:border-brand-light focus:ring-1 focus:ring-brand-light/40"
            autoComplete="off"
          />
        </div>
        <Button type="submit" disabled={loading}>
          {loading ? 'Hesaplanıyor…' : 'Analiz Et'}
        </Button>
      </form>

      {error && (
        <p className="mt-4 rounded-lg border border-brand-danger/50 bg-brand-danger/10 px-4 py-3 text-sm text-brand-danger">
          {error}
        </p>
      )}

      {result && strength && (
        <div className="mt-6 space-y-4 rounded-lg border border-brand-mid bg-brand-dark/60 p-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-brand-light">Güç seviyesi</p>
              <p className={`font-display text-2xl font-bold ${strength.color}`}>{strength.text}</p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-wider text-brand-light">Skor</p>
              <p className="font-mono text-2xl text-brand-cream">{result.score}/100</p>
            </div>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-brand-mid">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-danger via-brand-light to-brand-cream transition-all duration-500"
              style={{ width: `${result.score}%` }}
            />
          </div>

          <div className="rounded-lg border border-brand-light/40 bg-brand-mid/30 p-4">
            <p className="text-xs uppercase tracking-wider text-brand-light">Tahmini kırılma süresi</p>
            <p className="mt-1 font-display text-3xl font-bold text-brand-cream">
              {result.crack_time_human}
            </p>
            <p className="mt-2 font-mono text-xs text-brand-light">
              Karakter kümesi: {result.charset_size} · Anahtar uzayı: ~{result.keyspace.toExponential(2)}
            </p>
          </div>

          <ul className="space-y-1 text-sm text-brand-light">
            {result.feedback.map((msg) => (
              <li key={msg} className="flex gap-2">
                <span className="text-brand-cream">›</span>
                {msg}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
