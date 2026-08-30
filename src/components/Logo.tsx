import LogoMark from './LogoMark'

interface Props {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'dark' | 'light'
  showBadge?: boolean
}

export default function Logo({ size = 'md', variant = 'dark', showBadge = false }: Props) {
  const markSizes = { sm: 28, md: 36, lg: 52 }
  const textClasses = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-3xl',
  }

  return (
    <div className="flex items-center gap-2.5">
      <LogoMark size={markSizes[size]} />
      <div className="flex items-center gap-2">
        <span
          className={`font-black tracking-tight leading-none ${textClasses[size]} ${
            variant === 'light' ? 'text-white' : 'text-[#0A0A0A]'
          }`}
        >
          Posmo
        </span>
        {showBadge && (
          <span
            className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md"
            style={{
              background: variant === 'light' ? 'rgba(255,204,0,0.15)' : 'rgba(0,0,0,0.07)',
              color: variant === 'light' ? '#FFCC00' : '#555',
            }}
          >
            MTN MoMo
          </span>
        )}
      </div>
    </div>
  )
}
