'use client'

import { AppContext } from '@/app/providers'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useContext } from 'react'

export function ArticleBackButton() {
  const router = useRouter()
  const { previousPathname } = useContext(AppContext)

  if (!previousPathname) return null

  return (
    <button
      type="button"
      onClick={() => router.back()}
      aria-label="Go back to articles"
      className="text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-1 text-sm transition-colors"
    >
      <ArrowLeft className="size-3.5 shrink-0" aria-hidden="true" />
      Back
    </button>
  )
}
