interface MarqueeRibbonProps {
  items: string[]
  tone?: 'dark' | 'coral'
}

export function MarqueeRibbon({ items, tone = 'dark' }: MarqueeRibbonProps) {
  const bgClass =
    tone === 'coral'
      ? 'bg-coral-panel text-white border-y border-white/15'
      : 'bg-[var(--color-marquee-bg)] text-[var(--color-marquee-ink)] border-y border-hairline'

  const dotClass = tone === 'coral' ? 'bg-white' : 'bg-coral'
  const repeated = [...items, ...items, ...items, ...items]

  return (
    <div className={`overflow-hidden py-3 select-none ${bgClass}`} aria-hidden="true">
      <div className="marquee-track items-center gap-8">
        {repeated.map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center gap-8">
            <span
              className={`font-sans text-sm sm:text-base font-bold tracking-[0.22em] whitespace-nowrap ${
                index % 2 === 1 ? 'marquee-outline' : ''
              }`}
            >
              {item}
            </span>
            <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${dotClass}`} />
          </div>
        ))}
      </div>
    </div>
  )
}
