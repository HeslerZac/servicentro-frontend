import { clsx } from 'clsx'
import React from 'react'

export function Table({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={clsx('overflow-x-auto rounded-lg border border-gray-300 bg-white', className)}>
      <table className="table">
        {children}
      </table>
    </div>
  )
}

export function THead({ children }: { children: React.ReactNode }) {
  return <thead><tr className="bg-white border-b font-bold text-[#5B6672]">{children}</tr></thead>
}

export function Th({ children, className, colSpan }: { children: React.ReactNode; className?: string; colSpan?: number }) {
  return <th className={clsx('th text-lg font-semibold text-[#5B6672]', className)} colSpan={colSpan}>{children}</th>
}

export function TBody({ children }: { children: React.ReactNode }) {
  return <tbody>{children}</tbody>
}

export function Tr({ children }: { children: React.ReactNode }) {
  return <tr className="border-b even:bg-[#ECF2F8]">{children}</tr>
}

export function Td({ children, className, colSpan }: { children: React.ReactNode; className?: string; colSpan?: number }) {
  return <td className={clsx('td text-base text-[#5B6672]', className)} colSpan={colSpan}>{children}</td>
}
