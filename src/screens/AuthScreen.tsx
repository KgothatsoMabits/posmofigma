import Logo from '../components/Logo'
import DesktopBrandPanel from '../components/DesktopBrandPanel'

interface Props {
  onPhoneNumber: () => void
  onEmail: () => void
  onLogin: () => void
  onBack: () => void
}

export default function AuthScreen({ onPhoneNumber, onEmail, onLogin, onBack }: Props) {
  return (
    <div className="min-h-screen flex">
      {/* Desktop left brand panel */}
      <DesktopBrandPanel />

      {/* Right / main auth content */}
      <div className="flex-1 bg-white flex flex-col overflow-y-auto">
        <div className="flex-1 flex flex-col max-w-[440px] mx-auto w-full px-6 py-10 lg:py-16">
          {/* Back button */}
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-400 hover:text-gray-800 transition-colors mb-10 self-start group"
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
          <div className="lg:hidden mb-10">
            <Logo size="md" showBadge />
          </div>

          {/* Heading */}
          <div className="space-y-2 mb-10">
            <h1 className="text-2xl lg:text-3xl font-black text-[#0A0A0A] leading-tight tracking-tight">
              Welcome to Posmo
            </h1>
            <p className="text-gray-500 text-base">
              {"Choose how you'd like to continue."}
            </p>
          </div>

          {/* Auth options */}
          <div className="space-y-4">
            {/* Primary — MTN / phone */}
            <button
              onClick={onPhoneNumber}
              className="w-full bg-[#FFCC00] text-[#0A0A0A] font-bold text-base py-4 px-5 rounded-2xl hover:bg-[#E5B800] active:scale-[0.97] transition-all duration-150 flex items-center gap-3"
              style={{ boxShadow: '0 4px 20px rgba(255,204,0,0.22)' }}
            >
              <span className="w-8 h-8 rounded-xl bg-[#0A0A0A]/10 flex items-center justify-center flex-shrink-0">
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
                  <path
                    d="M3 3.5C3 2.67 3.67 2 4.5 2h2L8 5.5 6 7c.8 1.6 2.4 3.2 4 4l2-2 3.5 1.5v2c0 .83-.67 1.5-1.5 1.5C7.4 14 3 9.6 3 3.5z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="flex-1 text-left">Continue with phone number</span>
              {/* MTN MoMo micro-badge */}
              <span className="text-[9px] font-bold uppercase tracking-wider bg-[#0A0A0A]/10 px-2 py-0.5 rounded-md hidden sm:block">
                MTN MoMo
              </span>
            </button>

            {/* Secondary — email */}
            <button
              onClick={onEmail}
              className="w-full bg-white text-[#0A0A0A] font-semibold text-base py-4 px-5 rounded-2xl border-2 border-gray-200 hover:border-gray-400 hover:bg-gray-50 active:scale-[0.97] transition-all duration-150 flex items-center gap-3"
            >
              <span className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
                  <rect x="1.5" y="3.5" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M1.5 6.5l7 4.5 7-4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="flex-1 text-left">Continue with email</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gray-300">
                <path
                  d="M6 3l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Divider */}
            <div className="flex items-center gap-4 py-1">
              <div className="flex-1 h-px bg-gray-100" />
              <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">or</span>
              <div className="flex-1 h-px bg-gray-100" />
            </div>

            {/* Login link */}
            <p className="text-center text-sm text-gray-500">
              Already have an account?{' '}
              <button
                onClick={onLogin}
                className="text-[#0A0A0A] font-bold hover:underline underline-offset-2"
              >
                Log in
              </button>
            </p>
          </div>

          {/* Bottom trust badges */}
          <div className="mt-auto pt-10">
            <div className="flex items-center justify-center gap-5 text-xs text-gray-300 font-medium flex-wrap">
              <div className="flex items-center gap-1.5">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M6 1L2 3v3c0 2.5 1.7 4.8 4 5.4 2.3-.6 4-2.9 4-5.4V3L6 1z"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinejoin="round"
                  />
                </svg>
                Bank-grade security
              </div>
              <div className="flex items-center gap-1.5">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1" />
                  <path
                    d="M4 6l1.5 1.5 3-3"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                POPIA compliant
              </div>
              <div className="flex items-center gap-1.5">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <rect x="1.5" y="3" width="9" height="7" rx="1.5" stroke="currentColor" strokeWidth="1" />
                  <path d="M4 3V2a2 2 0 0 1 4 0v1" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                </svg>
                SARB standardised
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
