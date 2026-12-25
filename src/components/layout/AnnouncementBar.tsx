
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function AnnouncementBar() {
  return (
    <div className="bg-primary text-white">
      <div className="container flex min-h-10 items-center justify-between gap-4 py-2 text-xs sm:text-sm">
        <p className="font-medium">
          Your future begins with the right skills.
        </p>

        <Link
          to="/admissions"
          className="inline-flex shrink-0 items-center gap-2 font-semibold text-secondary transition-colors hover:text-white"
        >
          Admissions Enquiries
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}

export default AnnouncementBar
