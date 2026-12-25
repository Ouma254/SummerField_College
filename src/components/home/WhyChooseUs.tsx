
import {
  BookOpenCheck,
  Lightbulb,
  GraduationCap,
  Handshake,
  Laptop,
  TrendingUp,
} from 'lucide-react'
import SectionHeading from '../common/SectionHeading'

const reasons = [
  {
    icon: BookOpenCheck,
    number: '01',
    title: 'Learning with Purpose',
    description:
      'An educational experience designed to develop knowledge, understanding and practical ability.',
  },
  {
    icon: Laptop,
    number: '02',
    title: 'Technology and Innovation',
    description:
      'Explore technology and develop the digital skills needed in an increasingly connected world.',
  },
  {
    icon: Lightbulb,
    number: '03',
    title: 'Practical Thinking',
    description:
      'Encouraging creativity, independent thinking and solutions to real-world challenges.',
  },
  {
    icon: GraduationCap,
    number: '04',
    title: 'Personal Development',
    description:
      'Build confidence, discipline and the ability to continue learning throughout life.',
  },
  {
    icon: Handshake,
    number: '05',
    title: 'Supportive Environment',
    description:
      'A welcoming learning environment that values inclusion, respect and collaboration.',
  },
  {
    icon: TrendingUp,
    number: '06',
    title: 'Professional Growth',
    description:
      'Develop competencies that support further education and career opportunities.',
  },
]

function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container">

        <SectionHeading
          eyebrow="The Summerfield Difference"
          title="An environment designed for growth."
          description="Education should equip you with more than knowledge. It should help you develop the skills, confidence and perspective to move forward."
          align="center"
        />

        <div className="mt-16 grid gap-px bg-[#E8EBE7] sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, number, title, description }) => (
            <article
              key={number}
              className="group bg-white p-8 transition-colors hover:bg-ivory sm:p-10"
            >
              <div className="flex items-center justify-between">
                <Icon
                  size={30}
                  strokeWidth={1.4}
                  className="text-primary"
                />
                <span className="font-serif text-sm text-secondary">
                  {number}
                </span>
              </div>

              <h3 className="mt-8 font-serif text-xl text-primary">
                {title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-muted">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
