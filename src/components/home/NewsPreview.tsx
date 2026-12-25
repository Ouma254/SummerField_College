
import { ArrowRight, CalendarDays, Newspaper } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../common/SectionHeading'
import { newsArticles } from '../../data/news'
import { events } from '../../data/events'

function NewsPreview() {
  const hasContent = newsArticles.length > 0 || events.length > 0

  return (
    <section className="section-padding bg-ivory">
      <div className="container">

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Stay Connected"
            title="What's happening at Summerfield."
            description="Keep up with institutional updates, college announcements and upcoming activities."
          />

          <Link
            to="/news"
            className="inline-flex shrink-0 items-center gap-2 border-b border-primary pb-2 text-sm font-bold text-primary hover:text-secondary"
          >
            View All Updates
            <ArrowRight size={16} />
          </Link>
        </div>

        {!hasContent ? (
          <div className="mt-14 grid gap-6 md:grid-cols-2">

            <div className="border border-black/5 bg-white p-9">
              <Newspaper size={30} className="text-primary" />
              <h3 className="mt-6 font-serif text-2xl text-primary">
                College News
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                Institutional announcements and the latest college news
                will be published here.
              </p>
            </div>

            <div className="border border-black/5 bg-white p-9">
              <CalendarDays size={30} className="text-primary" />
              <h3 className="mt-6 font-serif text-2xl text-primary">
                Upcoming Events
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                Important dates, college activities and upcoming events
                will appear here.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {newsArticles.slice(0, 2).map((article) => (
              <article key={article.id} className="bg-white">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />

                <div className="p-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
                    {article.category} · {article.date}
                  </p>

                  <h3 className="mt-4 font-serif text-2xl text-primary">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {article.excerpt}
                  </p>

                  <Link
                    to={`/news/${article.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-secondary"
                  >
                    Read More
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default NewsPreview
