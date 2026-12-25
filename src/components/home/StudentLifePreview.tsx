
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../common/SectionHeading'

const experiences = [
  {
    title: 'Collaborative Learning',
    description: 'Share ideas, work together and learn from others.',
    image:
      'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Technology & Innovation',
    description: 'Explore technology and develop practical capabilities.',
    image:
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Personal Development',
    description: 'Build confidence, communication and leadership skills.',
    image:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85',
  },
]

function StudentLifePreview() {
  return (
    <section className="section-padding bg-white">
      <div className="container">

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Beyond the Classroom"
            title="A place to learn, connect and grow."
            description="Education is also about experiences, relationships and discovering what you are capable of achieving."
          />

          <Link
            to="/student-life"
            className="inline-flex shrink-0 items-center gap-2 border-b border-primary pb-2 text-sm font-bold text-primary hover:text-secondary"
          >
            Explore Student Life
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {experiences.map((item, index) => (
            <article key={item.title} className="group">
              <div className="aspect-[5/4] overflow-hidden bg-ivory">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="mt-6">
                <span className="text-xs font-bold tracking-widest text-secondary">
                  0{index + 1}
                </span>

                <h3 className="mt-3 font-serif text-2xl text-primary">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StudentLifePreview
