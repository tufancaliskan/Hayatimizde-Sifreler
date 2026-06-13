import { useEffect, useState } from 'react'
import { checkPhishingAnswers, getPhishingQuestions } from '../../api/client'
import Button from '../ui/Button'

/**
 * Phishing recognition quiz — answers graded by FastAPI.
 */
export default function PhishingGame() {
  const [questions, setQuestions] = useState([])
  const [choices, setChoices] = useState({})
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    getPhishingQuestions()
      .then(setQuestions)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  function setChoice(questionId, guessPhishing) {
    setChoices((prev) => ({ ...prev, [questionId]: guessPhishing }))
    setResult(null)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (questions.length === 0) return

    const unanswered = questions.filter((q) => choices[q.id] === undefined)
    if (unanswered.length > 0) {
      setError(`Lütfen tüm senaryoları yanıtlayın (${unanswered.length} eksik).`)
      return
    }

    setSubmitting(true)
    setError(null)
    try {
      const answers = questions.map((q) => ({
        question_id: q.id,
        guess_phishing: choices[q.id],
      }))
      const data = await checkPhishingAnswers(answers)
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  function handleReset() {
    setChoices({})
    setResult(null)
    setError(null)
  }

  if (loading) {
    return (
      <section className="rounded-xl border border-brand-mid bg-brand-mid/25 p-6 text-center text-brand-light">
        Senaryolar yükleniyor…
      </section>
    )
  }

  return (
    <section
      id="phishing"
      className="rounded-xl border border-brand-mid bg-brand-mid/25 p-6 sm:p-8"
    >
      <h2 className="font-display text-xl font-bold text-brand-cream sm:text-2xl">
        Phishing Avı
      </h2>
      <p className="mt-2 text-sm text-brand-light">
        Sosyal mühendislik simülasyonu: Her mesaj için{' '}
        <strong className="text-brand-cream">Phishing</strong> veya{' '}
        <strong className="text-brand-cream">Güvenli</strong> seçin.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        {questions.map((q, index) => {
          const resultItem = result?.results?.find((r) => r.question_id === q.id)
          const choice = choices[q.id]

          return (
            <article
              key={q.id}
              className={`rounded-lg border p-4 sm:p-5 ${
                resultItem
                  ? resultItem.correct
                    ? 'border-brand-cream/40 bg-brand-mid/20'
                    : 'border-brand-danger/40 bg-brand-danger/5'
                  : 'border-brand-mid bg-brand-dark/40'
              }`}
            >
              <p className="font-mono text-xs uppercase tracking-wider text-brand-light">
                {index + 1}. {q.channel}
              </p>
              <p className="mt-1 text-xs text-brand-light">
                Gönderen: <span className="font-mono text-brand-cream">{q.from_label}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-brand-cream/90">{q.body}</p>

              {!result && (
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setChoice(q.id, true)}
                    className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                      choice === true
                        ? 'border-brand-danger bg-brand-danger/20 text-brand-cream'
                        : 'border-brand-mid text-brand-light hover:border-brand-danger/50'
                    }`}
                  >
                    Phishing
                  </button>
                  <button
                    type="button"
                    onClick={() => setChoice(q.id, false)}
                    className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                      choice === false
                        ? 'border-brand-cream/50 bg-brand-cream/15 text-brand-cream'
                        : 'border-brand-mid text-brand-light hover:border-brand-cream/30'
                    }`}
                  >
                    Güvenli
                  </button>
                </div>
              )}

              {resultItem && (
                <p className="mt-3 text-sm text-brand-light">
                  {resultItem.correct ? '✓ Doğru — ' : '✗ Yanlış — '}
                  {resultItem.explanation}
                </p>
              )}
            </article>
          )
        })}

        {error && (
          <p className="rounded-lg border border-brand-danger/50 bg-brand-danger/10 px-4 py-3 text-sm text-brand-danger">
            {error}
          </p>
        )}

        {result && (
          <div className="rounded-lg border border-brand-light/40 bg-brand-mid/30 p-5 text-center">
            <p className="font-display text-2xl font-bold text-brand-cream">
              {result.correct} / {result.total}
            </p>
            <p className="mt-1 text-sm text-brand-light">Başarı: %{result.score_percent}</p>
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          {!result ? (
            <Button type="submit" disabled={submitting}>
              {submitting ? 'Kontrol ediliyor…' : 'Cevapları Gönder'}
            </Button>
          ) : (
            <Button type="button" variant="secondary" onClick={handleReset}>
              Tekrar Dene
            </Button>
          )}
        </div>
      </form>
    </section>
  )
}
