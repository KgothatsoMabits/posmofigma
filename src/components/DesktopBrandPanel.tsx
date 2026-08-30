import Logo from './Logo'

const FEATURES = [
  'PayShap QR payments in seconds',
  'Real-time inventory & sales tracking',
  'Pay suppliers digitally via MTN MoMo',
]

export default function DesktopBrandPanel() {
  return (
    <div className="hidden lg:flex lg:w-[480px] xl:w-[560px] bg-[#0A0A0A] flex-col p-12 relative overflow-hidden flex-shrink-0">
      {/* Glow top-right */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '-80px',
          right: '-80px',
          width: '380px',
          height: '380px',
          background: 'radial-gradient(circle, rgba(255,204,0,0.13) 0%, transparent 70%)',
        }}
      />
      {/* Glow bottom-left */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '-60px',
          left: '-60px',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(255,204,0,0.07) 0%, transparent 70%)',
        }}
      />

      {/* Logo */}
      <Logo variant="light" size="md" showBadge />

      {/* Center content */}
      <div className="flex-1 flex flex-col justify-center gap-10 relative z-10">
        {/* Abstract illustration */}
        <div className="w-48 h-48">
          <PanelIllustration />
        </div>

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#FFCC00]/10 border border-[#FFCC00]/20 px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFCC00] animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#FFCC00]/80">
              90,000+ Spaza shops across SA
            </span>
          </div>

          <h2 className="text-4xl font-black text-white leading-tight tracking-tight">
            The Smart OS<br />for Your Spaza Shop.
          </h2>
          <p className="text-white/45 text-base leading-relaxed max-w-xs">
            Accept payments, manage stock, and pay suppliers — all inside MTN MoMo. No monthly fees.
          </p>
        </div>

        <div className="space-y-3">
          {FEATURES.map((feature) => (
            <div key={feature} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-[#FFCC00] flex items-center justify-center flex-shrink-0">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path
                    d="M2 5l2 2.5 4-4"
                    stroke="#0A0A0A"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-white/70 text-sm font-medium">{feature}</span>
            </div>
          ))}
        </div>

        {/* Partner logos strip */}
        <div className="border-t border-white/8 pt-6 space-y-3">
          <p className="text-white/25 text-xs font-semibold uppercase tracking-wider">Integrated with</p>
          <div className="flex flex-wrap gap-2">
            {['MTN MoMo', 'PayShap SA', 'BankservAfrica', 'Capitec'].map((p) => (
              <span
                key={p}
                className="text-[11px] font-bold text-white/40 bg-white/5 border border-white/8 px-2.5 py-1 rounded-lg"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Starter fee note */}
      <div className="relative z-10 flex items-center gap-3 mt-6">
        <div className="border border-[#FFCC00]/30 rounded-xl px-4 py-2.5 bg-[#FFCC00]/5">
          <div className="text-[#FFCC00] font-black text-lg leading-none">1.5%</div>
          <div className="text-white/30 text-[11px] font-semibold uppercase tracking-wider mt-0.5">Starter fee</div>
        </div>
        <div className="border border-white/10 rounded-xl px-4 py-2.5 bg-white/3">
          <div className="text-white font-black text-lg leading-none">R99</div>
          <div className="text-white/30 text-[11px] font-semibold uppercase tracking-wider mt-0.5">Pro monthly</div>
        </div>
      </div>
    </div>
  )
}

function PanelIllustration() {
  return (
    <svg viewBox="0 0 180 180" fill="none" className="w-full h-full">
      <circle cx="90" cy="90" r="80" stroke="white" strokeOpacity="0.05" strokeWidth="1" />
      <circle cx="90" cy="90" r="58" stroke="#FFCC00" strokeOpacity="0.13" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="90" cy="90" r="36" fill="#1A1A1A" stroke="#FFCC00" strokeWidth="1.5" />
      {/* P mark */}
      <path
        d="M 78 78 H 96 C 104 78 104 92 96 92 H 86 V 102 H 78 Z M 86 84 H 94 C 98 84 98 86 94 86 H 86 Z"
        fill="#FFCC00"
        fillRule="evenodd"
      />
      <circle cx="90" cy="10" r="4" fill="#FFCC00" opacity="0.8" />
      <circle cx="170" cy="90" r="3.5" fill="#FFCC00" opacity="0.5" />
      <circle cx="90" cy="170" r="3" fill="#FFCC00" opacity="0.4" />
      <circle cx="10" cy="90" r="4" fill="#FFCC00" opacity="0.6" />
      <line x1="90" y1="14" x2="90" y2="54" stroke="#FFCC00" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="3 4" />
      <line x1="166" y1="90" x2="126" y2="90" stroke="#FFCC00" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="3 4" />
      <line x1="90" y1="166" x2="90" y2="126" stroke="#FFCC00" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="3 4" />
      <line x1="14" y1="90" x2="54" y2="90" stroke="#FFCC00" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="3 4" />
    </svg>
  )
}
