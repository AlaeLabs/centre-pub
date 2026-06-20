import { Loader2 } from 'lucide-react'

export default function LoadingSpinner({ fullScreen = false, size = 'md' }) {
  const sizeClasses = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' }

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-bg z-50">
        <Loader2 className={`${sizeClasses.lg} text-text animate-spin`} />
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center py-8">
      <Loader2 className={`${sizeClasses[size]} text-text animate-spin`} />
    </div>
  )
}
