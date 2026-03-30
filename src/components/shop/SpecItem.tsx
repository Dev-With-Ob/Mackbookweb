// components/SpecItem.tsx
import  type { LucideIcon } from 'lucide-react'

interface SpecItemProps {
  icon: LucideIcon
  label: string
  value: string
}

function SpecItem({ icon: Icon, label, value }: SpecItemProps) {
  return (
    <div className="flex items-center gap-2 p-2 rounded-lg bg-neutral-900/30 hover:bg-neutral-900/50 transition-all duration-200">
      <Icon className="w-3.5 h-3.5 text-neutral-500 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-[10px] text-neutral-500 uppercase tracking-wide">{label}</p>
        <p className="text-xs text-white font-medium truncate">{value}</p>
      </div>
    </div>
  )
}

export default SpecItem