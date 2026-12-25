
import { Quote } from 'lucide-react'
import { testimonials } from '../../data/testimonials'

function Testimonials() {
  if (testimonials.length === 0) return null

  return (
    <section className="section-padding bg-white">
      <div className="container">

        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-secondary">
            Student Experiences
          </span>

          <h2 className="heading-serif mt-5 text-3xl text-primary sm:text-4xl">
            Stories from our learning community.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="border border-black/5 bg-ivory p-8"
            >
              <Quote size={28} className="text-secondary" />

              <p className="mt-6 text-sm leading-8 text-charcoal">
                "{item.message}"
              </p>

              <div className="mt-8 border-t border-black/10 pt-5">
                <h3 className="font-semibold text-primary">
                  {item.name}
                </h3>

                <p className="mt-1 text-xs text-muted">
                  {item.programme}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
