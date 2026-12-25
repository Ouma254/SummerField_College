
import { ArrowUpRight, BookOpen, Target, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../common/SectionHeading'
import { college } from '../../data/college'

const highlights = [
  {
    icon: BookOpen,
    title: 'Practical Education',
    description: 'Learning focused on useful knowledge and applicable skills.',
  },
  {
    icon: Target,
    title: 'Career Development',
    description: 'Building competencies for professional growth and opportunity.',
  },
  {
    icon: Users,
    title: 'Student Development',
    description: 'Encouraging confidence, collaboration and lifelong learning.',
  },
]

function Introduction() {
  return (
    <section className="section-padding bg-ivory">
      <div className="container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

        {/* Visual */}
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden bg-[#E3E8E2]">
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=85"
              alt="Students walking together on a college campus"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="absolute -bottom-6 -right-3 max-w-[230px] bg-primary p-6 text-white sm:-right-6">
            <span className="block font-serif text-2xl text-secondary">
              Learn with Purpose
            </span>
            <p className="mt-2 text-sm leading-6 text-white/70">
              Knowledge and skills for a changing world.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="pt-5 lg:pt-0">
          <SectionHeading
            eyebrow="Who We Are"
            title="Education that prepares you for more."
            description={college.description}
          />

          <p className="mt-6 text-sm leading-8 text-muted">
            At Summerfield College, we believe that meaningful education
            goes beyond the classroom. It is about developing knowledge,
            practical abilities, professional confidence and the mindset
            to embrace new opportunities.
          </p>

          <div className="mt-9 space-y-6">
            {highlights.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-white text-primary">
                  <Icon size={21} />
                </div>

                <div>
                  <h3 className="font-semibold text-charcoal">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/about"
            className="mt-10 inline-flex items-center gap-3 border-b border-primary pb-2 text-sm font-bold text-primary transition-colors hover:border-secondary hover:text-secondary"
          >
            Discover Our College
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Introduction
