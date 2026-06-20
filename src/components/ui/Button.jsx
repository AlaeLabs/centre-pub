const variants = {
  primary: 'bg-accent-ink text-accent hover:bg-accent-ink/80',
  secondary: 'border border-border text-text hover:border-accent-ink',
  ghost: 'bg-transparent text-text hover:bg-bg-alt',
}

export default function Button({ variant = 'primary', className = '', children, ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-full text-[14px] sm:text-[15px] px-5 sm:px-6 py-2.5 font-medium transition-colors ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
