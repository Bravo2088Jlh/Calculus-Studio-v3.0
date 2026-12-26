import { ChevronDown } from 'lucide-react'

interface FilterSelectProps {
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
  disabled?: boolean
  className?: string
}

export function FilterSelect({ label, value, onChange, options, disabled, className = '' }: FilterSelectProps) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-[12px] font-medium text-ink-mute">{label}</span>
      <span className="relative block">
        <select
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className="cs-focus h-9 w-full appearance-none rounded-lg border border-line bg-paper-raised pl-3 pr-8 text-[15px] text-ink transition-colors hover:border-line-strong disabled:cursor-not-allowed disabled:bg-paper-sunken/60 disabled:text-ink-faint"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={14}
          className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-mute"
        />
      </span>
    </label>
  )
}