interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  light?: boolean;
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  light = false,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={className}>
      <p
        className={`font-sans text-[10px] md:text-[11px] font-medium tracking-[0.28em] uppercase mb-4 ${
          light ? 'text-taupe' : 'text-taupe'
        }`}
      >
        {index} &nbsp;/&nbsp; {eyebrow}
      </p>
      <h2
        className={`font-serif font-normal text-[34px] sm:text-[42px] lg:text-[52px] leading-[1.08] tracking-[-0.01em] ${
          light ? 'text-ivory' : 'text-espresso'
        }`}
      >
        {title}
      </h2>
    </div>
  );
}
