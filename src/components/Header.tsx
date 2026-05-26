import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Header() {
  const { totalItems, toggleCart } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/shop?category=hair-clips', label: 'Hair Clips' },
    { to: '/shop?category=scrunchies', label: 'Scrunchies' },
    { to: '/shop?category=gift-sets', label: 'Gift Sets' },
  ]

  function handleSearch(event: React.FormEvent) {
    event.preventDefault()
    if (!searchQuery.trim()) return
    navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`)
    setSearchOpen(false)
    setSearchQuery('')
  }

  return (
    <>
      <div className="bg-[#F3D8D2] py-2.5 text-center text-[11px] font-sans font-medium text-brown">
        <span className="inline-flex items-center gap-2">
          Free shipping on orders over $60
          <HeartIcon size={12} />
        </span>
      </div>
      <header className="relative z-40 bg-cream">
        <div className="mx-auto max-w-[1510px] px-5 sm:px-10 xl:pr-[388px]">
          <div className="flex h-[72px] items-center justify-between md:h-[92px]">
            <Link to="/" className="flex items-center gap-1 text-brown transition-colors hover:text-sage">
              <span className="font-serif text-[28px] font-semibold tracking-[-0.05em]">Loopi</span>
              <FlowerMark />
            </Link>

            <nav className="hidden items-center gap-9 lg:flex">
              {navLinks.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `font-sans text-[12px] font-medium transition-colors ${
                      isActive ? 'text-sage' : 'text-brown hover:text-sage'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a href="#about" className="font-sans text-[12px] font-medium text-brown transition-colors hover:text-sage">
                About
              </a>
              <a href="#contact" className="font-sans text-[12px] font-medium text-brown transition-colors hover:text-sage">
                Contact
              </a>
            </nav>

            <div className="flex items-center gap-1 md:gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen((visible) => !visible)}
                className="rounded-full p-2 text-brown transition-colors hover:text-sage"
                aria-label="Search"
              >
                <SearchIcon />
              </button>
              <button type="button" className="hidden rounded-full p-2 text-brown transition-colors hover:text-sage sm:block" aria-label="Account">
                <UserIcon />
              </button>
              <button
                type="button"
                onClick={toggleCart}
                className="relative rounded-full p-2 text-brown transition-colors hover:text-sage"
                aria-label="Cart"
              >
                <BagIcon />
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-blush px-1 text-[9px] font-semibold text-white">
                  {totalItems || 0}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((visible) => !visible)}
                className="rounded-full p-2 text-brown lg:hidden"
                aria-label="Menu"
              >
                {mobileOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>

          {searchOpen && (
            <form onSubmit={handleSearch} className="pb-4 animate-fade-in">
              <div className="relative">
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search for clips and scrunchies"
                  className="w-full rounded-xl border border-border bg-card px-4 py-3 pr-11 text-sm text-brown outline-none focus:border-sage"
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-brown-light">
                  <SearchIcon />
                </button>
              </div>
            </form>
          )}
        </div>

        {mobileOpen && (
          <nav className="border-t border-border bg-card px-5 py-3 lg:hidden">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                onClick={() => setMobileOpen(false)}
                to={link.to}
                className="block border-b border-border py-3 text-sm text-brown last:border-none"
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
    </>
  )
}

function FlowerMark() {
  return (
    <svg className="text-sage" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45">
      <circle cx="12" cy="12" r="2.3" />
      <path d="M12 9C8.8 7.1 8.8 3 12 2.2c3.2.8 3.2 4.9 0 6.8ZM15 12c1.9-3.2 6-3.2 6.8 0-.8 3.2-4.9 3.2-6.8 0ZM12 15c3.2 1.9 3.2 6 0 6.8-3.2-.8-3.2-4.9 0-6.8ZM9 12c-1.9 3.2-6 3.2-6.8 0 .8-3.2 4.9-3.2 6.8 0Z" />
      <path d="M14.1 9.9c.8-3.2 4.2-4.6 5.5-2-1.2 2.9-4.2 3.2-5.5 2ZM14.1 14.1c3.2.8 4.6 4.2 2 5.5-2.9-1.2-3.2-4.2-2-5.5ZM9.9 14.1c-.8 3.2-4.2 4.6-5.5 2 1.2-2.9 4.2-3.2 5.5-2ZM9.9 9.9c-3.2-.8-4.6-4.2-2-5.5 2.9 1.2 3.2 4.2 2 5.5Z" />
    </svg>
  )
}

function HeartIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65">
      <path d="M20.8 4.8a5.2 5.2 0 0 0-7.4 0L12 6.2l-1.4-1.4a5.2 5.2 0 1 0-7.4 7.4L12 21l8.8-8.8a5.2 5.2 0 0 0 0-7.4Z" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55">
      <circle cx="12" cy="7.5" r="4" />
      <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
    </svg>
  )
}

function BagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55">
      <path d="M5 8h14l1 13H4L5 8Z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  )
}
