import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { organization } from '@/data/organization'

const navItems = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    children: [
      { label: 'Who We Are', to: '/about' },
      { label: 'Our Story', to: '/our-story' },
      { label: 'Strategic Objectives', to: '/strategic-objectives' },
    ],
  },
  {
    label: 'Our Work',
    children: [
      { label: 'What We Do', to: '/programs' },
      { label: 'Where We Work', to: '/where-we-work' },
      { label: 'Our Impact', to: '/impact' },
      { label: 'Projects', to: '/projects' },
    ],
  },
  {
    label: 'Resources',
    children: [
      { label: 'News & Events', to: '/news-events' },
      { label: 'Publications', to: '/publications' },
      { label: 'Media Gallery', to: '/media-gallery' },
    ],
  },
  { label: 'Partners & Donors', to: '/partners' },
  { label: 'Careers', to: '/careers' },
  { label: 'Get Involved', to: '/get-involved' },
  { label: 'Contact', to: '/contact' },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `block px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'text-aado-primary'
        : 'text-gray-700 hover:text-aado-primary'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container-aado">
        <div className="flex h-16 items-center justify-between md:h-20">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-aado-primary text-sm font-bold text-white">
              AADO
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold leading-tight text-aado-primary-dark">
                {organization.shortName}
              </p>
              <p className="text-xs text-aado-muted">Access Aid & Development</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {navItems.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 transition hover:text-aado-primary"
                    aria-expanded={openDropdown === item.label}
                  >
                    {item.label}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  {openDropdown === item.label && (
                    <div className="absolute left-0 top-full min-w-[220px] rounded-lg border border-gray-100 bg-white py-2 shadow-lg">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          className={({ isActive }) =>
                            `block px-4 py-2 text-sm ${
                              isActive
                                ? 'bg-aado-surface font-medium text-aado-primary'
                                : 'text-gray-700 hover:bg-aado-surface hover:text-aado-primary'
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink key={item.to} to={item.to!} className={linkClass}>
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link to="/get-involved#donate" className="btn-accent text-sm">
              Donate
            </Link>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-gray-700 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-gray-100 bg-white lg:hidden"
          aria-label="Mobile"
        >
          <div className="container-aado space-y-1 py-4">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.label} className="space-y-1">
                  <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-aado-muted">
                    {item.label}
                  </p>
                  {item.children.map((child) => (
                    <NavLink
                      key={child.to}
                      to={child.to}
                      className={linkClass}
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to!}
                  className={linkClass}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </NavLink>
              ),
            )}
            <Link
              to="/get-involved#donate"
              className="btn-accent mt-4 block text-center"
              onClick={() => setMobileOpen(false)}
            >
              Donate
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
