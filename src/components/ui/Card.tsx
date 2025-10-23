import { clsx } from 'clsx'
import React from 'react'

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={clsx('card bg-white', className)}>{children}</div>
}

export function CardHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <div>
        <h2 className="text-2xl font-bold text-[#5B6672]">{title}</h2>
        {subtitle && <p className="text-base text-[#838EAD] mt-0.5">{subtitle}</p>}
      </div>
      {actions}
    </div>
  )
}

