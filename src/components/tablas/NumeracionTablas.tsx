import React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const WINDOW = 5

type NumeracionTablasProps = {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  className?: string
}

export function NumeracionTablas({
  currentPage,
  totalPages,
  onPageChange,
  className = ""
}: NumeracionTablasProps) {
  if (totalPages <= 1) return null

  const windowIndex  = Math.floor((currentPage - 1) / WINDOW)
  const windowStart  = windowIndex * WINDOW + 1
  const windowEnd    = Math.min(windowStart + WINDOW - 1, totalPages)
  const hasPrevWindow = windowStart > 1
  const hasNextWindow = windowEnd < totalPages

  const pages = Array.from(
    { length: windowEnd - windowStart + 1 },
    (_, i) => windowStart + i
  )

  return (
    <div className={`w-full flex justify-end ${className}`}>
      <div className="flex items-center gap-1">

        {hasPrevWindow && (
          <button
            type="button"
            onClick={() => onPageChange(windowStart - 1)}
            className="min-w-6 h-6 px-1.5 rounded-md text-slate-500 hover:text-primary transition-colors flex items-center"
          >
            <ChevronLeft size={13} />
          </button>
        )}

        {pages.map((page) => {
          const isActive = page === currentPage
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              className={`min-w-6 h-6 px-2 rounded-md text-[11px] font-semibold transition-colors ${
                isActive
                  ? "bg-primary text-white"
                  : "bg-transparent text-slate-500 hover:text-primary"
              }`}
            >
              {page}
            </button>
          )
        })}

        {hasNextWindow && (
          <button
            type="button"
            onClick={() => onPageChange(windowEnd + 1)}
            className="min-w-6 h-6 px-1.5 rounded-md text-slate-500 hover:text-primary transition-colors flex items-center"
          >
            <ChevronRight size={13} />
          </button>
        )}

      </div>
    </div>
  )
}