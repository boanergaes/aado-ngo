import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Logo } from '@/components/ui/Logo'
import { ThemeToggle } from '@/components/ui/ThemeToggle'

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
      isActive ? 'text-nav-active' : 'text-header-muted hover:text-nav-hover'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-header-border bg-header backdrop-blur supports-[backdrop-filter]:bg-header/80">
      <div className="container-aado">
        <div
          className="flex items-center justify-between"
          style={{ height: 'var(--header-height)' }}
        >
          <Logo />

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
                    className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-header-muted transition hover:text-nav-hover"
                    aria-expanded={openDropdown === item.label}
                  >
                    {item.label}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  {openDropdown === item.label && (
                    <div className="absolute left-0 top-full min-w-[220px] rounded-lg border border-dropdown-border bg-dropdown py-2 shadow-lg">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          className={({ isActive }) =>
                            `block px-4 py-2 text-sm ${
                              isActive
                                ? 'bg-surface font-medium text-nav-active'
                                : 'text-header-muted hover:bg-surface hover:text-nav-hover'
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

          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle />
            <Link to="/get-involved#donate" className="btn-accent text-sm">
              Donate
            </Link>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="btn-ghost"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-header-border bg-header lg:hidden"
          aria-label="Mobile"
        >
          <div className="container-aado space-y-1 py-4">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.label} className="space-y-1">
                  <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted">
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
