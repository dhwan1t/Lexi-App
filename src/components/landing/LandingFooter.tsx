'use client'

import Link from 'next/link'
import { Github, Linkedin } from 'lucide-react'

const footerLinks = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Audience', href: '#audience' },
      { label: 'Demo', href: '#demo' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Accessibility', href: '#solution' },
      { label: 'Browser Extension', href: '#features' },
      { label: 'Future Scope', href: '/#vision' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Shresth Chauhan', href: 'mailto:shresth@example.com' },
      { label: 'GitHub', href: 'https://github.com/' },
      { label: 'LinkedIn', href: 'https://linkedin.com/' },
    ],
  },
]

export default function LandingFooter() {
  return (
    <footer className="border-t border-border bg-muted/60">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                DL
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Dyslexia-Friendly</p>
                <p className="text-base font-semibold text-foreground">Learning Companion</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Turning complex text into an accessible, auditory, and visual learning experience for every reader.
            </p>
            <div className="flex items-center gap-3">
              <Link
                href="https://github.com/"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </Link>
              <Link
                href="https://linkedin.com/"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {footerLinks.map((column) => (
            <div key={column.title} className="space-y-3">
              <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                {column.title}
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {column.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-muted"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-border bg-background/70">
        <div className="container mx-auto flex flex-col gap-2 px-4 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <span>© 2025 Dyslexia-Friendly Learning Companion — Prototype v1.0</span>
          <span>Built with accessibility-first design and open web standards.</span>
        </div>
      </div>
    </footer>
  )
}


