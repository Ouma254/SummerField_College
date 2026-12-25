
import {
  ArrowRight,
  ArrowUpRight,
  Monitor,
  Cpu,
  Network,
  Code,
  ClipboardList,
  BriefcaseBusiness,
  Languages,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../common/SectionHeading'
import { programmes } from '../../data/programmes'

const programmeIcons = {
  monitor: Monitor,
  cpu: Cpu,
  network: Network,
  code: Code,
  'clipboard-list': ClipboardList,
  'briefcase-business': BriefcaseBusiness,
  languages: Languages,
}

function ProgrammesPreview() {
  return (
    <section className="section-padding bg-ivory">
      <div className="container">

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Explore Academics"
            title="Knowledge for a world of opportunity."
            description="Explore learning areas designed to develop technical, professional and business competencies."
          />

          <Link
            to="/academics"
            className="inline-flex shrink-0 items-center gap-3 border-b border-primary pb-2 text-sm font-bold text-primary hover:text-secondary"
          >
            View All Programmes
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programmes.map((programme) => {
            const Icon =
              programmeIcons[
                programme.icon as keyof typeof programmeIcons
              ]

            return (
              <article
                key={programme.id}
                className="group flex min-h-[265px] flex-col border border-black/5 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center bg-ivory text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  <span className="text-xs font-semibold tracking-widest text-secondary">
                    {programme.id}
                  </span>
                </div>

                <h3 className="mt-8 font-serif text-xl text-primary">
                  {programme.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-muted">
                  {programme.description}
                </p>

                <Link
                  to={`/academics/${programme.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-secondary"
                >
                  Explore Programme
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ProgrammesPreview
