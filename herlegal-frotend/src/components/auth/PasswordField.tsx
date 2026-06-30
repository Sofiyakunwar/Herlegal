import { Eye, EyeSlash } from '@phosphor-icons/react'

interface PasswordFieldProps {
  value: string
  type: string
  placeholder: string
  showPassword: boolean
  onChange: (value: string) => void
  onToggle: () => void
}

export function PasswordField({
  value,
  type,
  placeholder,
  showPassword,
  onChange,
  onToggle,
}: PasswordFieldProps) {
  return (
    <div className="relative">
      <input
        className="input-field pr-12"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required
      />
      <button
        type="button"
        onClick={onToggle}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[#4B5563] hover:bg-[#F3F4F6]"
        aria-label={showPassword ? 'Hide password' : 'Show password'}
      >
        {showPassword ? <EyeSlash size={18} /> : <Eye size={18} />}
      </button>
    </div>
  )
}
