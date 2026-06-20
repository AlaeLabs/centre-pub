export default function Card({ className = '', children, ...props }) {
  return (
    <div
      className={`border border-border rounded-2xl p-6 bg-surface ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
