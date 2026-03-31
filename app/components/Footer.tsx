"use client"
import Link from "next/link"

export function Footer() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el)
      el.scrollIntoView({
        behavior: 'smooth',
      })
  }
  return (
    <footer className="bg-background border-t border-border pt-20 pb-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-20">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="block mb-6">
              <span className="text-3xl font-bold tracking-tighter block">
                CNN URBAN VILLA
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                by CNN Developers
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              A premium estate development in the heart of Awka, Anambra State.
              Secure, well-planned, and built for long-term value.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-6">
              The Estate
            </h4>
            <ul className="space-y-4">
              <li>
                <button
                  onClick={() => handleScrollTo('estate')}
                  className="text-sm hover:text-accent transition-colors text-left"
                >
                  Estate Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo('features')}
                  className="text-sm hover:text-accent transition-colors text-left"
                >
                  Features & Amenities
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo('masterplan')}
                  className="text-sm hover:text-accent transition-colors text-left"
                >
                  Masterplan
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo('location')}
                  className="text-sm hover:text-accent transition-colors text-left"
                >
                  Location
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-6">
              CNN Developers
            </h4>
            <ul className="space-y-4">
              <li>
                <button
                  onClick={() => handleScrollTo('developer')}
                  className="text-sm hover:text-accent transition-colors text-left"
                >
                  About the Developer
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo('why')}
                  className="text-sm hover:text-accent transition-colors text-left"
                >
                  Why This Estate
                </button>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm hover:text-accent transition-colors"
                >
                  Book Inspection
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm hover:text-accent transition-colors"
                >
                  Speak to an Advisor
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="text-sm">
                Government Reserved Area
                <br />
                Awka, Anambra State, Nigeria
              </li>
              <li>
                <a
                  href="mailto:info@cnnurbanvilla.com"
                  className="text-sm hover:text-accent transition-colors"
                >
                  info@cnnurbanvilla.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+2348000000000"
                  className="text-sm hover:text-accent transition-colors"
                >
                  +234 800 000 0000
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground font-mono">
            &copy; {new Date().getFullYear()} CNN DEVELOPERS. ALL RIGHTS
            RESERVED.
          </p>
          <div className="flex space-x-6">
            <a
              href="#"
              className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
            >
              INSTAGRAM
            </a>
            <a
              href="#"
              className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
            >
              FACEBOOK
            </a>
            <a
              href="#"
              className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
            >
              TWITTER
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
