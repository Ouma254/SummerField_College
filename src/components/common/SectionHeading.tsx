
interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`max-w-2xl ${
        align === 'center' ? 'mx-auto text-center' : 'text-left'
      }`}
    >
      {eyebrow && (
        <div className={`mb-4 flex items-center gap-3 ${
          align === 'center' ? 'justify-center' : ''
        }`}>
          <span className="h-px w-8 bg-secondary" />
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-secondary">
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        className={`heading-serif text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl ${
          light ? 'text-white' : 'text-primary'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p className={`mt-5 text-base leading-8 ${
          light ? 'text-white/65' : 'text-muted'
        }`}>
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
