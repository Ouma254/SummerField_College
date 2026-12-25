import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
} from 'lucide-react'
import { college } from '../../data/college'

const quickLinks = [
  { label: 'About Summerfield', href: '/about' },
  { label: 'Academic Programmes', href: '/academics' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Student Life', href: '/student-life' },
  { label: 'News & Events', href: '/news' },
  { label: 'Contact Us', href: '/contact' },
]

const programmes = [
  'Information Technology',
  'Computer Hardware',
  'Computer Networking',
  'Software Engineering',
  'Project Management',
  'Business Administration',
  'Language Proficiency',
]

const socialLinks = [
  { href: college.socialLinks.facebook, label: 'Facebook' },
  { href: college.socialLinks.instagram, label: 'Instagram' },
  { href: college.socialLinks.linkedin, label: 'LinkedIn' },
  { href: college.socialLinks.youtube, label: 'YouTube' },
]

function Footer() {
  return (
    <footer className="bg-[#102F28] text-white">
      <div className="container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-20">
        {/* Brand */}
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center border border-secondary font-serif text-2xl font-bold">
              S
            </div>

            <div>
              <span className="block font-serif text-2xl font-bold">
                Summerfield
              </span>
              <span className="block text-[10px] uppercase tracking-[0.3em] text-white/55">
                College
              </span>
            </div>
          </Link>

          <p className="mt-6 max-w-xs text-sm leading-7 text-white/65">
            {college.description}
          </p>

          <div className="mt-7 flex items-center gap-3">
            {socialLinks.map(({ href, label }) =>
              href ? (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 items-center justify-center border border-white/20 px-3 text-xs text-white/70 transition-colors hover:border-secondary hover:text-secondary"
                >
                  {label}
                </a>
              ) : null,
            )}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-6 font-serif text-lg">Explore</h3>

          <ul className="space-y-4">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  className="text-sm text-white/65 transition-colors hover:text-secondary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Programmes */}
        <div>
          <h3 className="mb-6 font-serif text-lg">Our Programmes</h3>

          <ul className="space-y-4">
            {programmes.map((programme) => (
              <li key={programme}>
                <Link
                  to="/academics"
                  className="text-sm text-white/65 transition-colors hover:text-secondary"
                >
                  {programme}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-6 font-serif text-lg">Get In Touch</h3>

          <ul className="space-y-5">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-1 shrink-0 text-secondary" />
              <span className="text-sm leading-6 text-white/65">
                {college.address}
                <br />
                {college.location}
              </span>
            </li>

            <li className="flex gap-3">
              <Phone size={18} className="shrink-0 text-secondary" />
              <span className="text-sm text-white/65">
                {college.phone}
              </span>
            </li>

            <li className="flex gap-3">
              <Mail size={18} className="shrink-0 text-secondary" />
              <span className="break-all text-sm text-white/65">
                {college.email}
              </span>
            </li>
          </ul>

          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-white"
          >
            Contact our team
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Footer bottom */}
      <div className="border-t border-white/10">
        <div className="container flex flex-col justify-between gap-4 py-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {college.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5">
            <Link to="/contact" className="hover:text-white">
              Contact
            </Link>

            <a
              href="#top"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              Back to top
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
