/**
 * Primary action button — brand palette.
 */
export default function Button({
  children,
  type = 'button',
  variant = 'primary',
  disabled = false,
  className = '',
  ...props
}) {
  const variants = {
    primary:
      'bg-brand-mid text-brand-cream border-brand-light/50 hover:bg-brand-mid/80',
    secondary:
      'bg-brand-cream/10 text-brand-cream border-brand-cream/30 hover:bg-brand-cream/20',
    ghost:
      'bg-transparent text-brand-light border-brand-mid hover:text-brand-cream hover:border-brand-light',
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center rounded-lg border px-5 py-2.5 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
