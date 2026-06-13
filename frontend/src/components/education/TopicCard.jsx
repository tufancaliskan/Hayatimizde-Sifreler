import Card from '../ui/Card'

/** Alt başlıklı eğitim kartı gövdesi */
export function TopicBody({ topic }) {
  return (
    <>
      {topic.content.map((paragraph) => (
        <p key={paragraph.slice(0, 48)} className="text-sm leading-relaxed text-brand-cream/90">
          {paragraph}
        </p>
      ))}

      {topic.sections?.map((section) => (
        <div key={section.title} className="mt-4 space-y-2">
          <h4 className="font-display text-sm font-semibold text-brand-cream sm:text-base">
            {section.title}
          </h4>
          {section.paragraphs?.map((p) => (
            <p key={p.slice(0, 48)} className="text-sm leading-relaxed text-brand-cream/90">
              {p}
            </p>
          ))}
          {section.bullets && (
            <ul className="ml-4 list-disc space-y-1.5 text-sm text-brand-cream/90">
              {section.bullets.map((item) => (
                <li key={item.slice(0, 48)}>{item}</li>
              ))}
            </ul>
          )}
          {section.items?.map((item) => (
            <div key={item.title} className="rounded-lg bg-brand-dark/25 p-3">
              <p className="text-sm font-medium text-brand-cream">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-brand-cream/90">{item.body}</p>
            </div>
          ))}
        </div>
      ))}

      <blockquote className="border-l-[3px] border-brand-light bg-brand-mid/25 py-2.5 pl-4 text-sm font-medium text-brand-cream">
        {topic.highlight}
      </blockquote>
    </>
  )
}

/** Günlük hayat eğitim kartı — başlık + TopicBody */
export function TopicCard({ topic }) {
  return (
    <Card className="!p-0 overflow-hidden">
      <div className="flex gap-4 border-b border-brand-mid bg-brand-dark/30 px-5 py-4 sm:px-6">
        <span className="text-2xl leading-none sm:text-3xl" aria-hidden>
          {topic.icon}
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-lg font-bold text-brand-cream sm:text-xl">
            {topic.title}
          </h3>
          <p className="mt-0.5 text-sm text-brand-light">{topic.subtitle}</p>
        </div>
      </div>
      <div className="space-y-3 px-5 py-4 sm:px-6 sm:py-5">
        <TopicBody topic={topic} />
      </div>
    </Card>
  )
}
