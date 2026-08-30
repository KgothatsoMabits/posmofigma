interface Props {
  onContinue: () => void
  onSkip: () => void
}

function ProgressDots({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className="rounded-full transition-all duration-300"
          style={{
            width: i === current ? '24px' : '8px',
            height: '8px',
            background: i === current ? '#FFCC00' : 'rgba(255,255,255,0.22)',
          }}
        />
      ))}
    </div>
  )
}

export default function OnboardingScreen1({ onContinue, onSkip }: Props) {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col lg:flex-row relative overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '50%',
          left: '35%',
          transform: 'translate(-50%, -50%)',
          width: '560px',
          height: '560px',
          background: 'radial-gradient(circle, rgba(255,204,0,0.09) 0%, transparent 70%)',
        }}
      />

      {/* Illustration panel */}
      <div className="flex-1 flex items-center justify-center p-10 lg:p-16 min-h-[48vh] lg:min-h-0 relative z-10">
        <div className="w-full max-w-[280px] lg:max-w-[400px]">
          <SpazaNetworkIllustration />
        </div>
      </div>

      {/* Content panel */}
      <div className="lg:w-[460px] xl:w-[520px] flex flex-col px-6 pb-10 lg:px-12 lg:py-12 relative z-10 flex-shrink-0">
        {/* Header row */}
        <div className="flex items-center justify-between mb-10 lg:mb-0">
          <ProgressDots current={0} total={2} />
          <button
            onClick={onSkip}
            className="text-white/45 text-sm font-semibold hover:text-white/80 transition-colors py-2 px-1"
          >
            Skip
          </button>
        </div>

        {/* Text + CTA */}
        <div className="lg:mt-auto space-y-8">
          <div className="space-y-4">
            <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#FFCC00]/70 border border-[#FFCC00]/20 px-3 py-1 rounded-full">
              Built for South African Townships
            </span>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black text-white leading-tight tracking-tight">
              Everything you need,<br />in one place.
            </h2>
            <p className="text-white/48 text-base leading-relaxed max-w-sm">
              Accept PayShap QR payments, manage your inventory, and pay suppliers — all inside MTN MoMo. No cash shortages, no manual books, no stress.
            </p>
          </div>

          {/* Mini feature chips */}
          <div className="flex flex-wrap gap-2">
            {['PayShap Payments', 'Inventory Tracking', 'Supplier Payouts'].map((f) => (
              <span
                key={f}
                className="text-xs font-semibold text-white/60 bg-white/6 border border-white/10 px-3 py-1.5 rounded-full"
              >
                {f}
              </span>
            ))}
          </div>

          <button
            onClick={onContinue}
            className="w-full bg-[#FFCC00] text-[#0A0A0A] font-bold text-base py-4 rounded-2xl hover:bg-[#E5B800] active:scale-[0.97] transition-all duration-150"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}

function SpazaNetworkIllustration() {
  return (
    <svg viewBox="0 0 300 290" fill="none" className="w-full h-full">
      {/* Background rings */}
      <circle cx="150" cy="145" r="130" stroke="white" strokeOpacity="0.04" strokeWidth="1" />
      <circle cx="150" cy="145" r="96" stroke="#FFCC00" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="5 8" />

      {/* Central hub — Posmo P */}
      <circle cx="150" cy="145" r="46" fill="#1C1C1C" />
      <circle cx="150" cy="145" r="46" stroke="#FFCC00" strokeWidth="2" />
      <circle cx="150" cy="145" r="36" fill="#242424" />
      <path
        d="M 138 130 H 154 C 162 130 162 142 154 142 H 146 V 160 H 138 Z M 146 134 H 152 C 156 134 156 138 152 138 H 146 Z"
        fill="#FFCC00"
        fillRule="evenodd"
      />

      {/* Top node — QR / PayShap */}
      <circle cx="150" cy="40" r="28" fill="#181818" stroke="#2A2A2A" strokeWidth="1.5" />
      {/* QR code simplified icon */}
      <rect x="140" y="30" width="7" height="7" rx="1.5" stroke="white" strokeWidth="1.2" strokeOpacity="0.65" />
      <rect x="153" y="30" width="7" height="7" rx="1.5" stroke="white" strokeWidth="1.2" strokeOpacity="0.65" />
      <rect x="140" y="43" width="7" height="7" rx="1.5" stroke="white" strokeWidth="1.2" strokeOpacity="0.65" />
      <rect x="153" y="43" width="3" height="3" fill="white" opacity="0.65" rx="0.5" />
      <rect x="158" y="43" width="3" height="3" fill="white" opacity="0.65" rx="0.5" />
      <rect x="153" y="48" width="3" height="3" fill="white" opacity="0.65" rx="0.5" />
      <line x1="150" y1="68" x2="150" y2="99" stroke="#FFCC00" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 5" />

      {/* Right node — Wallet/Payment card */}
      <circle cx="252" cy="145" r="28" fill="#181818" stroke="#2A2A2A" strokeWidth="1.5" />
      <rect x="239" y="137" width="26" height="17" rx="3.5" stroke="white" strokeWidth="1.5" strokeOpacity="0.65" />
      <line x1="239" y1="143" x2="265" y2="143" stroke="white" strokeWidth="1.5" strokeOpacity="0.65" />
      <line x1="242" y1="148.5" x2="248" y2="148.5" stroke="#FFCC00" strokeWidth="1.5" />
      <line x1="224" y1="145" x2="196" y2="145" stroke="#FFCC00" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 5" />

      {/* Bottom node — Inventory/Box */}
      <circle cx="150" cy="250" r="28" fill="#181818" stroke="#2A2A2A" strokeWidth="1.5" />
      {/* Box/inventory icon */}
      <rect x="138" y="241" width="24" height="18" rx="3" stroke="white" strokeWidth="1.5" strokeOpacity="0.65" />
      <line x1="138" y1="247" x2="162" y2="247" stroke="white" strokeWidth="1.5" strokeOpacity="0.45" />
      <line x1="150" y1="241" x2="150" y2="247" stroke="white" strokeWidth="1.5" strokeOpacity="0.45" />
      <line x1="150" y1="222" x2="150" y2="191" stroke="#FFCC00" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 5" />

      {/* Left node — Shop/Location */}
      <circle cx="48" cy="145" r="28" fill="#181818" stroke="#2A2A2A" strokeWidth="1.5" />
      {/* Shop icon */}
      <path d="M 38 148 H 58 V 158 H 38 Z" stroke="white" strokeWidth="1.5" strokeOpacity="0.55" strokeLinejoin="round" />
      <path d="M 36 148 L 40 140 H 56 L 60 148" stroke="white" strokeWidth="1.5" strokeOpacity="0.55" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="44" y="151" width="8" height="7" rx="1" stroke="white" strokeWidth="1.2" strokeOpacity="0.55" />
      <line x1="76" y1="145" x2="104" y2="145" stroke="#FFCC00" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 5" />

      {/* Corner accent dots */}
      <circle cx="206" cy="65" r="3.5" fill="white" opacity="0.18" />
      <circle cx="206" cy="224" r="3.5" fill="white" opacity="0.14" />
      <circle cx="94" cy="224" r="3.5" fill="white" opacity="0.14" />
      <circle cx="94" cy="65" r="3.5" fill="white" opacity="0.18" />

      {/* Floating Rand amount */}
      <rect x="168" y="54" width="68" height="28" rx="8" fill="#1E1E1E" stroke="#2A2A2A" strokeWidth="1" />
      <text fontSize="8" fontWeight="700" fill="#FFCC00" x="175" y="65" fontFamily="monospace">PAYMENT</text>
      <text fontSize="10" fontWeight="800" fill="white" x="175" y="78" fontFamily="monospace">R450.00</text>
    </svg>
  )
}
