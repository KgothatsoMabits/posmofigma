interface Props {
  size?: number
  className?: string
}

export default function LogoMark({ size = 40, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
    >
      <rect width="40" height="40" rx="10" fill="#FFCC00" />
      {/* Bold P letterform — compound path with counter, fill-rule evenodd */}
      <path
        d="M 8 8 H 24 C 34 8 34 22 24 22 H 15 V 32 H 8 Z M 15 13 H 22 C 28 13 28 17 22 17 H 15 Z"
        fill="#0A0A0A"
        fillRule="evenodd"
      />
    </svg>
  )
}
