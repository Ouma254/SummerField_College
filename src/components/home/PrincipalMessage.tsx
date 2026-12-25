
import { ArrowUpRight, Quote } from 'lucide-react'
import { Link } from 'react-router-dom'

function PrincipalMessage() {
  return (
    <section className="overflow-hidden bg-primary">
      <div className="container grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-20">

        <div className="relative mx-auto w-full max-w-md">
          <div className="aspect-[4/5] overflow-hidden bg-white/10">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85"
              alt="Placeholder portrait for the Summerfield College principal"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="absolute bottom-0 left-0 right-0 bg-[#102F28]/90 p-5 text-white">
            <p className="font-serif text-xl">College Leadership</p>
            <p className="mt-1 text-xs text-white/60">
              Official portrait and principal's details to be provided.
            </p>
          </div>
        </div>

        <div className="text-white">
          <Quote size={40} className="text-secondary" strokeWidth={1.2} />

          <p className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
            A Message from Our Leadership
          </p>

          <h2 className="mt-5 font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Education is the foundation of a brighter future.
          </h2>

          <p className="mt-7 text-base leading-8 text-white/70">
            At Summerfield College, our commitment is to create an
            environment where learners can discover their abilities,
            develop practical competencies and pursue meaningful
            opportunities.
          </p>

          <p className="mt-5 text-base leading-8 text-white/70">
            We believe in the power of education to transform individuals
            and communities. Through learning, dedication and continuous
            development, we encourage every student to take confident
            steps towards their aspirations.
          </p>

          <div className="mt-9 border-t border-white/20 pt-7">
            <p className="font-serif text-xl">Summerfield College</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/50">
              College Leadership
            </p>
          </div>

          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-secondary hover:text-white"
          >
            Discover Our Leadership
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default PrincipalMessage
