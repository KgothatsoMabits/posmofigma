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

export default function OnboardingScreen2({ onContinue, onSkip }: Props) {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col lg:flex-row relative overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '50%',
          left: '35%',
          transform: 'translate(-50%, -50%)',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(255,204,0,0.09) 0%, transparent 70%)',
        }}
      />

      {/* Illustration panel */}
      <div className="flex-1 flex items-center justify-center p-10 lg:p-16 min-h-[48vh] lg:min-h-0 relative z-10">
        <div className="w-full max-w-[240px] lg:max-w-[340px]">
          <PosmoPhoneIllustration />
        </div>
      </div>

      {/* Content panel */}
      <div className="lg:w-[460px] xl:w-[520px] flex flex-col px-6 pb-10 lg:px-12 lg:py-12 relative z-10 flex-shrink-0">
        {/* Header row */}
        <div className="flex items-center justify-between mb-10 lg:mb-0">
          <ProgressDots current={1} total={2} />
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
              Gauteng · KZN · Western Cape
            </span>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black text-white leading-tight tracking-tight">
              Built around what<br />matters to you.
            </h2>
            <p className="text-white/48 text-base leading-relaxed max-w-sm">
              From a street vendor in Soweto to a corner shop in Khayelitsha — Posmo adapts to your business. See your wallet balance, recent sales, and supplier payments in real time.
            </p>
          </div>

          {/* Hub cities */}
          <div className="flex flex-wrap gap-2">
            {['Soweto', 'Alexandra', 'Tembisa', 'Umlazi', 'Khayelitsha'].map((hub) => (
              <span
                key={hub}
                className="text-xs font-semibold text-white/50 bg-white/5 border border-white/8 px-3 py-1.5 rounded-full"
              >
                {hub}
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

function PosmoPhoneIllustration() {
  return (
    <svg viewBox="0 0 260 360" fill="none" className="w-full h-full">
      {/* Phone chassis */}
      <rect x="30" y="10" width="200" height="340" rx="30" fill="#181818" stroke="#2A2A2A" strokeWidth="1.5" />
      <rect x="42" y="24" width="176" height="312" rx="22" fill="#111111" />
      {/* Notch */}
      <rect x="100" y="10" width="60" height="16" rx="8" fill="#0A0A0A" />
      {/* Side button */}
      <rect x="230" y="90" width="4" height="24" rx="2" fill="#2A2A2A" />

      {/* Status bar */}
      <rect x="54" y="34" width="24" height="3" rx="1.5" fill="white" opacity="0.2" />
      <rect x="184" y="34" width="24" height="3" rx="1.5" fill="white" opacity="0.18" />

      {/* App header */}
      <rect x="42" y="48" width="176" height="40" rx="0" fill="#1A1A1A" />
      <rect x="54" y="58" width="24" height="24" rx="6" fill="#FFCC00" />
      {/* P mark in header */}
      <path
        d="M 59 63 H 68 C 72 63 72 69 68 69 H 63 V 75 H 59 Z M 63 66 H 67 C 69 66 69 68 67 68 H 63 Z"
        fill="#0A0A0A"
        fillRule="evenodd"
      />
      <rect x="84" y="61" width="48" height="5" rx="2.5" fill="white" opacity="0.6" />
      <rect x="84" y="70" width="32" height="4" rx="2" fill="white" opacity="0.25" />

      {/* Wallet balance card */}
      <rect x="54" y="100" width="152" height="70" rx="16" fill="#FFCC00" />
      <rect x="66" y="110" width="55" height="4" rx="2" fill="#0A0A0A" opacity="0.45" />
      <rect x="66" y="120" width="96" height="16" rx="4" fill="#0A0A0A" />
      {/* R12,450.00 text placeholder */}
      <rect x="70" y="124" width="88" height="8" rx="2" fill="#FFCC00" opacity="0.5" />
      {/* Receive / Pay Supplier buttons */}
      <rect x="66" y="147" width="60" height="16" rx="8" fill="rgba(0,0,0,0.15)" />
      <rect x="134" y="147" width="62" height="16" rx="8" fill="rgba(0,0,0,0.1)" />
      <rect x="72" y="151" width="48" height="8" rx="2" fill="#0A0A0A" opacity="0.5" />
      <rect x="140" y="151" width="50" height="8" rx="2" fill="#0A0A0A" opacity="0.4" />

      {/* PAYMENT RECEIVED badge overlay */}
      <rect x="140" y="97" width="72" height="22" rx="6" fill="#22C55E" />
      <rect x="146" y="101" width="60" height="6" rx="2" fill="white" opacity="0.9" />
      <rect x="150" y="109" width="32" height="6" rx="2" fill="white" opacity="0.7" />

      {/* Section header — Recent Sales */}
      <rect x="54" y="183" width="70" height="5" rx="2.5" fill="white" opacity="0.4" />
      <rect x="168" y="183" width="38" height="5" rx="2.5" fill="#FFCC00" opacity="0.7" />

      {/* Sale row 1 */}
      <rect x="54" y="200" width="152" height="34" rx="10" fill="#1E1E1E" />
      <rect x="66" y="207" width="56" height="5" rx="2.5" fill="white" opacity="0.5" />
      <rect x="66" y="217" width="36" height="4" rx="2" fill="white" opacity="0.22" />
      <rect x="168" y="210" width="30" height="8" rx="3" fill="#FFCC00" opacity="0.15" />
      <rect x="170" y="212" width="26" height="4" rx="2" fill="#FFCC00" opacity="0.8" />

      {/* Sale row 2 */}
      <rect x="54" y="244" width="152" height="34" rx="10" fill="#1E1E1E" />
      <rect x="66" y="251" width="68" height="5" rx="2.5" fill="white" opacity="0.45" />
      <rect x="66" y="261" width="44" height="4" rx="2" fill="white" opacity="0.2" />
      <rect x="168" y="254" width="30" height="8" rx="3" fill="#1A1A1A" />
      <rect x="170" y="256" width="26" height="4" rx="2" fill="white" opacity="0.4" />

      {/* Sale row 3 */}
      <rect x="54" y="288" width="152" height="34" rx="10" fill="#1E1E1E" />
      <rect x="66" y="295" width="50" height="5" rx="2.5" fill="white" opacity="0.4" />
      <rect x="66" y="305" width="30" height="4" rx="2" fill="white" opacity="0.18" />
      <rect x="168" y="298" width="30" height="8" rx="3" fill="#1A1A1A" />
      <rect x="170" y="300" width="26" height="4" rx="2" fill="white" opacity="0.35" />

      {/* Floating supplier paid card */}
      <rect x="0" y="180" width="80" height="40" rx="10" fill="#1C1C1C" stroke="#2A2A2A" strokeWidth="1" />
      <rect x="8" y="187" width="40" height="4" rx="2" fill="white" opacity="0.3" />
      <rect x="8" y="196" width="64" height="7" rx="2" fill="#FFCC00" opacity="0.9" />
      <rect x="8" y="208" width="50" height="3" rx="1.5" fill="white" opacity="0.2" />
      <line x1="80" y1="200" x2="42" y2="200" stroke="#FFCC00" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 4" />
    </svg>
  )
}
