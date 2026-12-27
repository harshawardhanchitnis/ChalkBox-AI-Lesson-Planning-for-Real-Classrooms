import type { ReactNode } from 'react'

type Props = {
  title: string
  badge: string
  eyebrow?: string
  className?: string
  bodyClassName?: string
  children: ReactNode
}

export function DiagramFrame({
  title,
  badge,
  eyebrow = 'Board visual',
  className = '',
  bodyClassName = 'overflow-x-auto p-4 sm:p-6',
  children,
}: Props) {
  return (
    <figure className={`overflow-hidden rounded-[24px] border border-[#cfd9cc] bg-[#102d21] shadow-[0_10px_30px_rgba(16,45,33,0.12)] ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-4 text-white">
        <div>
          <p className="text-[8px] font-extrabold uppercase tracking-[0.14em] text-[#a8cbb1]">
            {eyebrow}
          </p>
          <h3 className="mt-1 text-sm font-extrabold">
            {title}
          </h3>
        </div>

        <span className="rounded-full border border-white/15 bg-white/[0.08] px-3 py-1.5 text-[8px] font-bold text-[#d5e7d8]">
          {badge}
        </span>
      </div>

      <div className={bodyClassName}>
        {children}
      </div>
    </figure>
  )
}

export function ArrowMarker({ id }: { id: string }) {
  return (
    <defs>
      <marker
        id={id}
        markerWidth="8"
        markerHeight="8"
        refX="6"
        refY="3"
        orient="auto"
        markerUnits="strokeWidth"
      >
        <path
          d="M0,0 L0,6 L7,3 z"
          fill="#f3c96b"
        />
      </marker>
    </defs>
  )
}
