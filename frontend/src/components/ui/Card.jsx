import { Link } from 'react-router-dom'

/**
 * Reusable card — optional link wrapper for navigation cards.
 */
export default function Card({
  title,
  description,
  icon,
  to,
  children,
  compact = false,
  className = '',
}) {
  const inner = (
    <article
      className={`group rounded-xl border border-brand-mid bg-brand-mid/25 transition-all duration-300 hover:border-brand-light hover:border-glow ${
        compact ? 'flex flex-col p-5' : 'flex h-full flex-col p-6'
      } ${className}`}
    >
      {icon && (
        <div
          className={`shrink-0 text-3xl transition-transform group-hover:scale-105 ${
            compact ? 'mb-3' : 'mb-4'
          }`}
        >
          {icon}
        </div>
      )}
      {title && (
        <h3 className="shrink-0 font-display text-lg font-semibold text-brand-cream">{title}</h3>
      )}
      {description && (
        <p
          className={`mt-2 text-sm leading-relaxed text-brand-light ${
            compact ? '' : 'line-clamp-4 flex-1'
          }`}
        >
          {description}
        </p>
      )}
      {children}
    </article>
  )

  if (to) {
    return (
      <Link
        to={to}
        className={`block rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-light ${compact ? '' : 'h-full'}`}
      >
        {inner}
      </Link>
    )
  }

  return inner
}
