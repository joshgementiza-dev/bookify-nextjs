'use client'

import { Loader2 } from 'lucide-react'

interface LoadingOverlayProps {
  isOpen: boolean
}

const PROGRESS_STEPS = [
  'Uploading PDF',
  'Generating cover',
  'Synthesising voice',
]

export default function LoadingOverlay({ isOpen }: LoadingOverlayProps) {
  if (!isOpen) return null

  return (
    <div className="loading-wrapper">
      <div className="loading-shadow-wrapper bg-[var(--bg-primary)]">
        <div className="loading-shadow">
          <Loader2 className="loading-animation w-12 h-12 text-[var(--color-brand)]" />
          <p className="loading-title">Synthesising your book…</p>
          <ul className="loading-progress">
            {PROGRESS_STEPS.map((step) => (
              <li key={step} className="loading-progress-item">
                <span className="loading-progress-status" />
                <span className="text-[var(--text-secondary)]">{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
