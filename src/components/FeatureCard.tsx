import type { LucideIcon } from 'lucide-react'

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  accent?: 'accent' | 'amber' | 'mint'
}

const accentStyles = {
  accent: 'bg-accent/12 text-accent-soft border-accent/25',
  amber: 'bg-amber/12 text-amber border-amber/25',
  mint: 'bg-mint/12 text-mint border-mint/25',
}

export default function FeatureCard({ icon: Icon, title, description, accent = 'accent' }: FeatureCardProps) {
  return (
    <div className="group rounded-xl border border-base-700 bg-base-850/60 p-5 shadow-panel transition-all hover:-translate-y-1 hover:border-base-600">
      <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-lg border ${accentStyles[accent]}`}>
        <Icon size={18} strokeWidth={2.2} />
      </div>
      <h3 className="mb-1.5 font-display text-[15px] font-semibold text-base-100">{title}</h3>
      <p className="text-[13px] leading-relaxed text-base-300">{description}</p>
    </div>
  )
}
