import { useState } from 'react'
import Logo from '../components/Logo'
import DesktopBrandPanel from '../components/DesktopBrandPanel'

interface Props {
  onBack: () => void
  onSuccess: () => void
}

interface FormData {
  firstName: string
  lastName: string
  phone: string
  password: string
  agreeTerms: boolean
}

interface FormErrors {
  firstName?: string
  lastName?: string
  phone?: string
  password?: string
  agreeTerms?: string
}

export default function RegistrationScreen({ onBack, onSuccess }: Props) {
  const [form, setForm] = useState<FormData>({
    firstName: '',
    lastName: '',
    phone: '',
    password: '',
    agreeTerms: false,
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function updateField<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  function validate(): boolean {
    const next: FormErrors = {}
    if (!form.firstName.trim() || form.firstName.trim().length < 2)
      next.firstName = 'Please enter your first name'
    if (!form.lastName.trim() || form.lastName.trim().length < 2)
      next.lastName = 'Please enter your last name'
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 9)
      next.phone = 'Please enter a valid South African number'
    if (!form.password || form.password.length < 8)
      next.password = 'Password must be at least 8 characters'
    if (!form.agreeTerms)
      next.agreeTerms = 'You must accept the terms to continue'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setSubmitted(true)
    setTimeout(onSuccess, 2400)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <div className="text-center max-w-sm">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: '#FFCC00', boxShadow: '0 0 56px rgba(255,204,0,0.30)' }}
          >
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <path
                d="M7 18l8 8 14-14"
                stroke="#0A0A0A"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-[#0A0A0A] tracking-tight mb-3">
            {"You're all set!"}
          </h2>
          <p className="text-gray-500 text-base leading-relaxed">
            Welcome to Posmo, {form.firstName || 'there'}. Your Spaza shop OS is ready to go.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-50 border border-gray-100">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFCC00]/80">Powered by</span>
            <span className="text-[11px] font-black text-[#0A0A0A]">MTN MoMo</span>
          </div>
          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-400">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="animate-spin">
              <circle cx="7" cy="7" r="5.5" stroke="#E5E7EB" strokeWidth="1.5" />
              <path d="M7 1.5A5.5 5.5 0 0 1 12.5 7" stroke="#FFCC00" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Opening your dashboard…
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex">
      <DesktopBrandPanel />

      <div className="flex-1 bg-white flex flex-col overflow-y-auto">
        <div className="max-w-[440px] mx-auto w-full px-6 py-10 lg:py-16">
          {/* Back button */}
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-400 hover:text-gray-800 transition-colors mb-10 group"
          >
            <span className="w-8 h-8 rounded-xl bg-gray-100 group-hover:bg-gray-200 flex items-center justify-center transition-colors">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M10 3L5 8l5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-sm font-semibold">Back</span>
          </button>

          {/* Logo — mobile only */}
          <div className="lg:hidden mb-8">
            <Logo size="md" showBadge />
          </div>

          {/* Progress indicator */}
          <div className="flex items-center gap-3 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-[#FFCC00] flex items-center justify-center text-[11px] font-black text-[#0A0A0A] flex-shrink-0">
                1
              </div>
              <span className="text-xs font-semibold text-gray-700">Account details</span>
            </div>
            <div className="flex-1 h-px bg-gray-200" />
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[11px] font-black text-gray-400 flex-shrink-0">
                2
              </div>
              <span className="text-xs font-semibold text-gray-300">Verify phone</span>
            </div>
          </div>

          {/* Heading */}
          <div className="mb-8 space-y-1">
            <h1 className="text-2xl lg:text-3xl font-black text-[#0A0A0A] tracking-tight">
              Create your account
            </h1>
            <p className="text-gray-500 text-base">{"Let's get you started."}</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Name row */}
            <div className="grid grid-cols-2 gap-4">
              <TextField
                label="First name"
                placeholder="Sipho"
                value={form.firstName}
                onChange={(v) => updateField('firstName', v)}
                error={errors.firstName}
              />
              <TextField
                label="Last name"
                placeholder="Dlamini"
                value={form.lastName}
                onChange={(v) => updateField('lastName', v)}
                error={errors.lastName}
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Phone number
              </label>
              <div
                className={`flex rounded-2xl border-2 overflow-hidden transition-colors ${
                  errors.phone
                    ? 'border-red-400'
                    : 'border-gray-200 focus-within:border-[#FFCC00]'
                }`}
              >
                <div className="flex items-center gap-1.5 px-4 py-3.5 bg-gray-50 border-r border-gray-200 flex-shrink-0 select-none cursor-default">
                  <span className="text-base leading-none">🇿🇦</span>
                  <span className="text-sm font-bold text-gray-700">+27</span>
                  <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                    <path
                      d="M2 4l3.5 3.5L9 4"
                      stroke="#9CA3AF"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <input
                  type="tel"
                  placeholder="81 234 5678"
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className="flex-1 px-4 py-3.5 outline-none text-gray-900 placeholder:text-gray-400 text-base bg-white min-w-0"
                />
              </div>
              {errors.phone && <FieldError msg={errors.phone} />}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Password
              </label>
              <div
                className={`flex rounded-2xl border-2 overflow-hidden transition-colors ${
                  errors.password
                    ? 'border-red-400'
                    : 'border-gray-200 focus-within:border-[#FFCC00]'
                }`}
              >
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Min. 8 characters"
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  className="flex-1 px-4 py-3.5 outline-none text-gray-900 placeholder:text-gray-400 text-base bg-white min-w-0"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="px-4 text-gray-400 hover:text-gray-700 transition-colors flex-shrink-0"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              {errors.password && <FieldError msg={errors.password} />}
              {form.password && !errors.password && (
                <PasswordStrength password={form.password} />
              )}
            </div>

            {/* Terms checkbox */}
            <div>
              <label className="flex items-start gap-3 cursor-pointer group select-none">
                <button
                  type="button"
                  onClick={() => updateField('agreeTerms', !form.agreeTerms)}
                  className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 border-2 transition-all ${
                    form.agreeTerms
                      ? 'bg-[#FFCC00] border-[#FFCC00]'
                      : errors.agreeTerms
                      ? 'bg-white border-red-400'
                      : 'bg-white border-gray-300 group-hover:border-gray-400'
                  }`}
                  aria-checked={form.agreeTerms}
                  role="checkbox"
                >
                  {form.agreeTerms && (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path
                        d="M2 5l2 2.5 4-4"
                        stroke="#0A0A0A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
                <span className="text-sm text-gray-600 leading-relaxed">
                  I agree to the{' '}
                  <span className="font-semibold text-[#0A0A0A] underline underline-offset-2 cursor-pointer">
                    Terms of Service
                  </span>{' '}
                  and{' '}
                  <span className="font-semibold text-[#0A0A0A] underline underline-offset-2 cursor-pointer">
                    Privacy Policy
                  </span>
                </span>
              </label>
              {errors.agreeTerms && <FieldError msg={errors.agreeTerms} />}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-[#FFCC00] text-[#0A0A0A] font-bold text-base py-4 rounded-2xl hover:bg-[#E5B800] active:scale-[0.97] transition-all duration-150 mt-2"
              style={{ boxShadow: '0 4px 20px rgba(255,204,0,0.22)' }}
            >
              Create Account
            </button>

            <p className="text-center text-xs text-gray-400 leading-relaxed">
              Step 2 will verify your number via OTP — takes 30 seconds
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

/* ── Local sub-components ── */

function TextField({
  label,
  placeholder,
  value,
  onChange,
  error,
  type = 'text',
}: {
  label: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  error?: string
  type?: string
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full px-4 py-3.5 rounded-2xl border-2 outline-none text-gray-900 placeholder:text-gray-400 text-base transition-colors bg-white ${
          error ? 'border-red-400' : 'border-gray-200 focus:border-[#FFCC00]'
        }`}
      />
      {error && <FieldError msg={error} />}
    </div>
  )
}

function FieldError({ msg }: { msg: string }) {
  return (
    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1 font-medium">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="flex-shrink-0">
        <circle cx="6" cy="6" r="5.5" stroke="#EF4444" strokeWidth="1" />
        <path d="M6 3.5v3M6 8.5h.01" stroke="#EF4444" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      {msg}
    </p>
  )
}

function PasswordStrength({ password }: { password: string }) {
  const len = password.length
  const hasUpper = /[A-Z]/.test(password)
  const hasNumber = /\d/.test(password)
  const hasSpecial = /[^A-Za-z0-9]/.test(password)
  const score = (len >= 8 ? 1 : 0) + (hasUpper ? 1 : 0) + (hasNumber ? 1 : 0) + (hasSpecial ? 1 : 0)
  const labels = ['Weak', 'Fair', 'Good', 'Strong']
  const colors = ['#EF4444', '#F59E0B', '#3B82F6', '#22C55E']

  return (
    <div className="mt-2 space-y-1.5">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="flex-1 h-1 rounded-full transition-all duration-300"
            style={{ background: n <= score ? colors[score - 1] : '#E5E7EB' }}
          />
        ))}
      </div>
      {score > 0 && (
        <p className="text-xs font-semibold" style={{ color: colors[score - 1] }}>
          {labels[score - 1]}
        </p>
      )}
    </div>
  )
}

function EyeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M1 9C2.5 5.5 5.5 3 9 3s6.5 2.5 8 6c-1.5 3.5-4.5 6-8 6S2.5 12.5 1 9z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function EyeOffIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M2 2l14 14M7.5 7.6A2.5 2.5 0 0 0 11.4 11M5 5.2C2.8 6.5 1.5 8 1 9c1.5 3.5 4.5 6 8 6a9 9 0 0 0 3.8-.8M13 12.9A8.5 8.5 0 0 0 17 9C15.5 5.5 12.5 3 9 3c-1.4 0-2.7.4-3.8 1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
