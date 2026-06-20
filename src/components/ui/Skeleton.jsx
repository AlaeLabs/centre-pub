export default function SkeletonCard() {
  return (
    <div className="bg-bg rounded-xl p-6 shadow-sm">
      <div className="skeleton h-6 w-3/4 mb-4" />
      <div className="skeleton h-4 w-full mb-2" />
      <div className="skeleton h-4 w-5/6 mb-4" />
      <div className="skeleton h-10 w-1/3 rounded-lg" />
    </div>
  )
}

export function SkeletonTable({ rows = 5 }) {
  return (
    <div className="bg-bg rounded-xl shadow-sm overflow-hidden">
      <div className="p-4 border-b">
        <div className="skeleton h-8 w-48" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="p-4 border-b last:border-b-0 flex items-center gap-4">
          <div className="skeleton h-10 w-10 rounded-full" />
          <div className="flex-1">
            <div className="skeleton h-4 w-1/3 mb-2" />
            <div className="skeleton h-3 w-1/2" />
          </div>
          <div className="skeleton h-6 w-20 rounded-full" />
        </div>
      ))}
    </div>
  )
}

export function SkeletonStat() {
  return (
    <div className="bg-bg rounded-xl p-5 shadow-sm">
      <div className="skeleton h-10 w-10 rounded-lg mb-3" />
      <div className="skeleton h-8 w-16 mb-2" />
      <div className="skeleton h-4 w-24" />
    </div>
  )
}
