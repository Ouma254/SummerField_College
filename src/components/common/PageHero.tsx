import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

interface PageHeroProps {
  title: string
  description: string
  image: string
  breadcrumb?: string
}

function PageHero({
  title,
  description,
  image,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[420px] items-center overflow-hidden bg-primary">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#0B2923]/95 via-[#0B2923]/80 to-[#0B2923]/35" />

      <div className="container relative z-10 py-24 text-white">
        <nav className="mb-8 flex items-center gap-2 text-sm text-white/65">
          <Link to="/" className="flex items-center gap-2 hover:text-secondary">
            <Home size={15} />
            Home
          </Link>

          <ChevronRight size={14} />

          <span className="text-secondary">
            {breadcrumb || title}
          </span>
        </nav>

        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
            Summerfield College
          </p>

          <h1 className="font-serif text-5xl leading-tight md:text-6xl lg:text-7xl">
            {title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  )
}

export default PageHero
