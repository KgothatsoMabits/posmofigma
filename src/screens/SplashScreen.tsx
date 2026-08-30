import LogoMark from '../components/LogoMark'

interface Props {
  onGetStarted: () => void
}

export default function SplashScreen({ onGetStarted }: Props) {
  return (
    <div className="relative min-h-screen bg-[#0A0A0A] flex flex-col overflow-hidden">
      {/* Top ambient glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '-140px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '700px',
          height: '700px',
          background: 'radial-gradient(circle, rgba(255,204,0,0.16) 0%, transparent 65%)',
        }}
      />
      {/* Bottom-right accent */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '80px',
          right: '-60px',
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(255,204,0,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="flex-1 flex flex-col lg:flex-row relative z-10">
        {/* Main centered content */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">
          {/* Logo mark with glow halo */}
          <div className="relative mb-8">
            <div
              className="absolute rounded-[18px] blur-2xl"
              style={{
                inset: '-8px',
                background: 'rgba(255,204,0,0.30)',
                transform: 'scale(1.5)',
              }}
            />
            <LogoMark size={76} className="relative" />
          </div>

          {/* Product name */}
          <h1 className="text-6xl lg:text-7xl xl:text-8xl font-black text-white tracking-tight leading-none mb-3">
            Posmo
          </h1>

          {/* MTN MoMo badge */}
          <div className="flex items-center justify-center mb-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FFCC00]/60 border border-[#FFCC00]/20 px-3 py-1 rounded-full">
              Powered by MTN MoMo
            </span>
          </div>

          {/* Tagline */}
          <p className="text-lg lg:text-xl text-white/45 font-semibold max-w-xs leading-relaxed">
            The Smart OS for Your Spaza Shop.
          </p>

          {/* Central illustration */}
          <div className="mt-12 mb-6 w-60 h-60 lg:w-80 lg:h-80">
            <SplashIllustration />
          </div>
        </div>

        {/* Desktop right — social proof strips */}
        <div className="hidden lg:flex lg:w-[400px] xl:w-[460px] flex-col justify-center px-14 gap-5">
          <p className="text-white/25 text-xs font-semibold uppercase tracking-widest mb-1">
            Trusted by Spaza owners
          </p>
          {[
            { stat: '90,000+', label: 'Spaza shops across SA' },
            { stat: 'R12,450', label: 'Avg. monthly wallet balance' },
            { stat: '< 3 sec', label: 'PayShap QR payment time' },
          ].map(({ stat, label }) => (
            <div
              key={stat}
              className="border border-white/8 rounded-2xl px-6 py-5 bg-white/3 hover:bg-white/5 transition-colors"
            >
              <div className="text-3xl font-black text-[#FFCC00] mb-1">{stat}</div>
              <div className="text-sm text-white/40 font-medium">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="relative z-10 px-6 pb-10 lg:pb-14 w-full max-w-sm mx-auto">
        <button
          onClick={onGetStarted}
          className="w-full bg-[#FFCC00] text-[#0A0A0A] font-bold text-base lg:text-lg py-4 rounded-2xl hover:bg-[#E5B800] active:scale-[0.97] transition-all duration-150"
          style={{ boxShadow: '0 0 48px rgba(255,204,0,0.22)' }}
        >
          Get Started — It's Free
        </button>
        <p className="text-center text-white/25 text-xs mt-5 leading-relaxed">
          No monthly fees. Pay as you transact.
        </p>
      </div>
    </div>
  )
}

function SplashIllustration() {
  return (
    <svg viewBox="0 0 240 240" fill="none" className="w-full h-full">
      {/* Outer rings */}
      <circle cx="120" cy="120" r="112" stroke="white" strokeOpacity="0.04" strokeWidth="1" />
      <circle cx="120" cy="120" r="86" stroke="#FFCC00" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="5 7" />
      <circle cx="120" cy="120" r="60" stroke="#FFCC00" strokeOpacity="0.2" strokeWidth="1.5" />

      {/* Center hub */}
      <circle cx="120" cy="120" r="38" fill="#1C1C1C" />
      <circle cx="120" cy="120" r="38" stroke="#FFCC00" strokeWidth="2" />

      {/* Center P mark */}
      <path
        d="M 106 106 H 122 C 130 106 130 118 122 118 H 113 V 134 H 106 Z M 113 110 H 120 C 125 110 125 114 120 114 H 113 Z"
        fill="#FFCC00"
        fillRule="evenodd"
      />

      {/* Cardinal orbit dots */}
      <circle cx="120" cy="10" r="5.5" fill="#FFCC00" opacity="0.9" />
      <circle cx="230" cy="120" r="4.5" fill="#FFCC00" opacity="0.6" />
      <circle cx="120" cy="230" r="4" fill="#FFCC00" opacity="0.4" />
      <circle cx="10" cy="120" r="5" fill="#FFCC00" opacity="0.7" />

      {/* Diagonal dots */}
      <circle cx="198" cy="42" r="3.5" fill="white" opacity="0.2" />
      <circle cx="198" cy="198" r="3.5" fill="white" opacity="0.15" />
      <circle cx="42" cy="198" r="3.5" fill="white" opacity="0.15" />
      <circle cx="42" cy="42" r="3.5" fill="white" opacity="0.2" />

      {/* Connector spokes */}
      <line x1="120" y1="15" x2="120" y2="60" stroke="#FFCC00" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 5" />
      <line x1="225" y1="120" x2="180" y2="120" stroke="#FFCC00" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 5" />
      <line x1="120" y1="225" x2="120" y2="180" stroke="#FFCC00" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 5" />
      <line x1="15" y1="120" x2="60" y2="120" stroke="#FFCC00" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 5" />

      {/* Small accent ticks */}
      <circle cx="178" cy="54" r="2" fill="#FFCC00" opacity="0.35" />
      <circle cx="62" cy="178" r="2" fill="#FFCC00" opacity="0.25" />
    </svg>
  )
}
