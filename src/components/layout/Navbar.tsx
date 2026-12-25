import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react'

import { navigation } from '../../data/navigation'

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  const closeMenu = () => {
    setMobileOpen(false)
    setActiveDropdown(null)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur-md">
      <div className="container flex min-h-[82px] items-center justify-between gap-6">

        {/* College identity */}
        <Link
          to="/"
          onClick={closeMenu}
          aria-label="Summerfield College homepage"
          className="flex shrink-0 items-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center border border-secondary bg-primary font-serif text-xl font-bold text-white">
            S
          </div>

          <div>
            <span className="block font-serif text-xl font-bold tracking-tight text-primary">
              Summerfield
            </span>

            <span className="block text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">
              College
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-4 xl:flex 2xl:gap-6"
        >
          {navigation.map((item) => (
            <div key={item.label} className="group relative">

              <NavLink
                to={item.href}
                end={item.href === '/'}
                aria-haspopup={item.children ? 'true' : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-1 py-7 text-[13px] font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'text-primary'
                      : 'text-charcoal/75 hover:text-primary'
                  }`
                }
              >
                {item.label}

                {item.children && (
                  <ChevronDown
                    size={14}
                    className="transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                  />
                )}
              </NavLink>

              {item.children && (
                <div className="invisible absolute left-0 top-full z-50 min-w-64 translate-y-2 border border-black/5 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.href}
                      className="block border-l-2 border-transparent px-4 py-3 text-sm text-charcoal transition-colors hover:border-secondary hover:bg-ivory hover:text-primary"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          to="/admissions"
          className="hidden shrink-0 items-center gap-2 bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-lg xl:inline-flex"
        >
          Apply Now
          <ArrowUpRight size={16} />
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-11 w-11 items-center justify-center border border-black/10 text-primary transition-colors hover:bg-ivory xl:hidden"
        >
          {mobileOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile navigation */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-black/5 bg-white shadow-xl xl:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="container flex flex-col py-4"
          >
            {navigation.map((item) => (
              <div key={item.label} className="border-b border-black/5">

                <div className="flex items-center justify-between">

                  <NavLink
                    to={item.href}
                    end={item.href === '/'}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `py-4 text-sm font-semibold ${
                        isActive ? 'text-primary' : 'text-charcoal'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>

                  {item.children && (
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={activeDropdown === item.label}
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === item.label
                            ? null
                            : item.label,
                        )
                      }
                      className="p-3 text-primary hover:bg-ivory"
                    >
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-200 ${
                          activeDropdown === item.label ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {item.children && activeDropdown === item.label && (
                  <div className="pb-3 pl-5">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.href}
                        onClick={closeMenu}
                        className="block border-l border-secondary py-3 pl-4 text-sm text-muted transition-colors hover:text-primary"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <Link
              to="/admissions"
              onClick={closeMenu}
              className="mt-5 flex items-center justify-center gap-2 bg-primary px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              Apply Now
              <ArrowUpRight size={16} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar