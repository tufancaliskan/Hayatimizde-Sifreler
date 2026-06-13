import { useState } from 'react'
import { caesarCipher } from '../../api/client'
import Button from '../ui/Button'

/**
 * Caesar cipher workshop — encrypt/decrypt via FastAPI.
 */
export default function CaesarCipherGame() {
  const [text, setText] = useState('')
  const [shift, setShift] = useState(3)
  const [mode, setMode] = useState('encrypt')
  const [output, setOutput] = useState(null)
  const [note, setNote] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const data = await caesarCipher({ text, shift: Number(shift), mode })
      setOutput(data.result)
      setNote(data.note)
    } catch (err) {
      setError(err.message)
      setOutput(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      id="sezar"
      className="rounded-xl border border-brand-mid bg-brand-mid/25 p-6 sm:p-8"
    >
      <h2 className="font-display text-xl font-bold text-brand-cream sm:text-2xl">
        Sezar Şifresi Atölyesi
      </h2>
      <p className="mt-2 text-sm text-brand-light">
        Antik bir kaydırma şifrelemesi: harfler alfabede belirli sayıda ilerletilir. Metni
        şifreleyin veya çözün.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { value: 'encrypt', label: 'Şifrele' },
            { value: 'decrypt', label: 'Çöz' },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setMode(opt.value)}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                mode === opt.value
                  ? 'border-brand-light bg-brand-mid text-brand-cream'
                  : 'border-brand-mid text-brand-light hover:border-brand-light'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div>
          <label htmlFor="caesar-text" className="block text-sm font-medium text-brand-cream">
            Metin
          </label>
          <textarea
            id="caesar-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="Merhaba dünya"
            className="mt-2 w-full resize-y rounded-lg border border-brand-mid bg-brand-dark px-4 py-3 font-mono text-sm text-brand-cream outline-none placeholder:text-brand-light/50 focus:border-brand-light"
          />
        </div>

        <div>
          <label htmlFor="caesar-shift" className="block text-sm font-medium text-brand-cream">
            Kaydırma (0–25)
          </label>
          <input
            id="caesar-shift"
            type="number"
            min={0}
            max={25}
            value={shift}
            onChange={(e) => setShift(e.target.value)}
            className="mt-2 w-28 rounded-lg border border-brand-mid bg-brand-dark px-4 py-2 font-mono text-brand-cream outline-none focus:border-brand-light"
          />
        </div>

        <Button type="submit" variant="secondary" disabled={loading}>
          {loading ? 'İşleniyor…' : mode === 'encrypt' ? 'Şifrele' : 'Çöz'}
        </Button>
      </form>

      {error && (
        <p className="mt-4 rounded-lg border border-brand-danger/50 bg-brand-danger/10 px-4 py-3 text-sm text-brand-danger">
          {error}
        </p>
      )}

      {output !== null && (
        <div className="mt-6 space-y-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-brand-light">Sonuç</p>
            <pre className="mt-2 overflow-x-auto rounded-lg border border-brand-light/30 bg-brand-dark p-4 font-mono text-sm text-brand-cream whitespace-pre-wrap break-all">
              {output}
            </pre>
          </div>
          {note && (
            <p className="rounded-lg border border-brand-cream/20 bg-brand-cream/5 px-4 py-3 text-sm text-brand-light">
              {note}
            </p>
          )}
        </div>
      )}
    </section>
  )
}
