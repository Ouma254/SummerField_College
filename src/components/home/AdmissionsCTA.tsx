
import { ArrowRight, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'

function AdmissionsCTA() {
  return (
    <section className="relative overflow-hidden bg-[#EDECE3]">
      <div className="container py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">

          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3">
              <GraduationCap className="text-primary" size={27} />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
                Take Your Next Step
              </span>
            </div>

            <h2 className="font-serif text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
              Your future starts with a decision.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-muted">
              Discover our learning opportunities and take the first step
              towards developing the knowledge and skills you need.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
            <Link
              to="/admissions"
              className="inline-flex items-center justify-center gap-3 bg-primary px-8 py-5 text-sm font-bold text-white transition-colors hover:bg-primary-dark"
            >
              Explore Admissions
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center border border-primary/30 px-8 py-5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white"
            >
              Make an Enquiry
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AdmissionsCTA
