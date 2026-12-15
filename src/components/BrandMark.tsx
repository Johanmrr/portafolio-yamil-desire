interface BrandMarkProps {
  className?: string
}

export function BrandMark({ className = 'w-10 h-10' }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 4H30C38.8366 4 44 9.16344 44 18V40C44 42.2091 42.2091 44 40 44H18C9.16344 44 4 38.8366 4 30V8C4 5.79086 5.79086 4 8 4Z"
        className="fill-coral"
      />
      <path
        d="M11.5 15.5L17.2 24.4L22.8 15.5"
        stroke="#FFFFFF"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.2 24.4V33.5"
        stroke="#FFFFFF"
        strokeWidth="3.1"
        strokeLinecap="round"
      />
      <path
        d="M25.5 15.5H29.4C34.2 15.5 37.5 19 37.5 24.5C37.5 30 34.2 33.5 29.4 33.5H25.5V15.5Z"
        stroke="#FFFFFF"
        strokeWidth="3.1"
        strokeLinejoin="round"
      />
      <circle cx="37.5" cy="11.2" r="2" fill="#FFFFFF" opacity="0.9" />
    </svg>
  )
}
