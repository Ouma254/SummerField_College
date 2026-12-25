import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function Hero() {
  return (
    <section className="relative flex min-h-[620px] items-center overflow-hidden bg-primary md:min-h-[680px] xl:min-h-[740px]">

      {/* Background image */}
      <div
        className="absolute inset-0 scale-[1.02] bg-cover bg-[center_45%]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2200&q=85')",
        }}
      />

      {/* Image overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B2923]/95 via-[#0B2923]/80 to-[#0B2923]/30" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#0B2923]/65 via-transparent to-[#0B2923]/10" />

      {/* Hero content */}
      <div className="container relative z-10 flex items-center py-20 md:py-24">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl text-white"
        >

          {/* Eyebrow */}
          <div className="mb-7 flex items-center gap-3 md:mb-9">
            <span className="h-px w-12 bg-secondary" />

            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-secondary sm:text-xs">
              Welcome to Summerfield College
            </span>
          </div>

          {/* Main heading */}
          <h1 className="max-w-4xl font-serif text-[clamp(2.8rem,6vw,5.8rem)] font-medium leading-[1.08] tracking-tight">
            Discover Your Potential.

            <span className="mt-2 block text-secondary">
              Shape Your Future.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-2xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8 md:mt-9 md:text-lg">
            Education that empowers. Skills that make a difference.
            Discover opportunities to learn, grow and prepare for
            a changing professional world.
          </p>

          {/* Actions */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 md:mt-11">

            <Link
              to="/academics"
              className="group inline-flex min-h-14 items-center justify-center gap-3 bg-secondary px-7 py-4 text-sm font-bold text-[#202A27] transition-all duration-200 hover:bg-white hover:shadow-xl"
            >
              Explore Programmes

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/admissions"
              className="inline-flex min-h-14 items-center justify-center gap-2 border border-white/60 px-7 py-4 text-sm font-semibold text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-primary"
            >
              Apply Now
              <ArrowUpRight size={17} />
            </Link>

          </div>

          {/* Bottom statement */}
          <div className="mt-12 flex items-center gap-4 border-t border-white/20 pt-6 md:mt-16">
            <span className="h-2 w-2 shrink-0 rounded-full bg-secondary" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 sm:text-xs">
              Learn. Develop. Move Forward.
            </p>
          </div>

        </motion.div>
      </div>

      {/* Decorative vertical label */}
      <div className="absolute bottom-12 right-8 hidden lg:block">
        <span className="text-[10px] uppercase tracking-[0.35em] text-white/60 [writing-mode:vertical-rl]">
          Education · Skills · Opportunity
        </span>
      </div>

    </section>
  )
}

export default Hero