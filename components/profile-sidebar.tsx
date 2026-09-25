"use client"

import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import Link from "next/link"
import { Github, Linkedin, Mail, Twitter, Instagram, Menu, X } from "lucide-react"
import type { Profile } from "@/lib/generated/prisma/client"

const navItems = [
  { id: "tentang", label: "Tentang" },
  { id: "biodata", label: "Biodata" },
  { id: "keahlian", label: "Keahlian" },
  { id: "proyek", label: "Proyek" },
  { id: "portofolio", label: "Portofolio" },
  { id: "pendidikan", label: "Pendidikan" },
  { id: "organisasi", label: "Organisasi" },
  { id: "kontak", label: "Kontak" },
]

export function ProfileSidebar({
  activeSection,
  profile,
}: {
  activeSection: string
  profile: Profile | null
}) {
  const socials = [
    { href: profile?.github, label: "GitHub", icon: Github },
    { href: profile?.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: profile?.twitter, label: "Twitter", icon: Twitter },
    { href: profile?.instagram, label: "Instagram", icon: Instagram },
    { href: profile?.email ? `mailto:${profile.email}` : undefined, label: "Email", icon: Mail },
  ].filter((s): s is { href: string; label: string; icon: typeof Mail } => Boolean(s.href))

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileMenuOpen])

  const mobileMenu = (
    <>
      {/* Mobile menu toggle */}
      <button
        type="button"
        onClick={() => setMobileMenuOpen((open) => !open)}
        aria-expanded={mobileMenuOpen}
        aria-controls="mobile-nav"
        aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
        className="fixed right-6 top-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-background/80 text-foreground backdrop-blur transition-all duration-300 hover:border-primary/40 hover:text-primary lg:hidden"
      >
        {mobileMenuOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {/* Mobile menu overlay */}
      <div
        id="mobile-nav"
        className={`fixed inset-0 z-40 flex flex-col items-center gap-8 overflow-y-auto bg-background/98 px-6 py-20 backdrop-blur-lg transition-all duration-300 lg:hidden ${
          mobileMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav aria-label="Navigasi seksi">
          <ul className="flex flex-col items-center gap-5">
            {navItems.map((item, index) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id}>
                  <Link
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="group flex items-center gap-2"
                  >
                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.15em] transition-colors ${
                        isActive ? "text-primary" : "text-muted-foreground/60"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-mono text-xl uppercase tracking-[0.1em] transition-colors ${
                        isActive
                          ? "text-primary"
                          : "text-foreground/80 group-hover:text-primary"
                      }`}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <ul className="flex shrink-0 items-center gap-6" aria-label="Tautan sosial">
          {socials.map(({ href, label, icon: Icon }) => (
            <li key={label}>
              <Link
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                aria-label={label}
                className="text-muted-foreground transition-all duration-300 hover:text-primary"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )

  return (
    <>
      {mounted && createPortal(mobileMenu, document.body)}

      <aside className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[38%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        {/* Avatar + Status */}
        <div className="flex items-center gap-4">
          <div className="group relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-primary/30 ring-offset-2 ring-offset-background transition-all duration-300 hover:ring-primary/60 hover:scale-105">
            <Image
              src={profile?.photo || "/profile.jpg"}
              alt={`Foto profil ${profile?.name ?? ""}`}
              fill
              sizes="64px"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col">
            {profile?.available && (
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary animate-pulse">
                {profile.subtitle}
              </span>
            )}
            <span className="mt-1 inline-flex items-center gap-2 text-xs text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Berbasis di {profile?.location}
            </span>
          </div>
        </div>

        {/* Name & Title */}
        <h1 className="mt-8 text-balance text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
          <span className="bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            {profile?.name}
          </span>
        </h1>
        <h2 className="mt-3 text-lg font-medium text-foreground sm:text-xl">
          {profile?.title}
        </h2>
        <p className="mt-4 max-w-xs text-pretty leading-relaxed text-muted-foreground">
          {profile?.description}
        </p>

        {/* Navigation */}
        <nav className="mt-16 hidden lg:block" aria-label="Navigasi seksi">
          <ul className="flex flex-col gap-4">
            {navItems.map((item, index) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id}>
                  <Link
                    href={`#${item.id}`}
                    className="group flex items-center gap-4 py-1 magnetic"
                  >
                    <span
                      className={`h-px transition-all duration-300 ease-out ${isActive
                        ? "w-16 bg-foreground shadow-[0_0_10px_rgba(45,212,191,0.3)]"
                        : "w-8 bg-muted-foreground/40 group-hover:w-16 group-hover:bg-foreground group-hover:shadow-[0_0_10px_rgba(45,212,191,0.2)]"
                        }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`font-mono text-xs uppercase tracking-[0.2em] transition-all duration-300 ${isActive
                        ? "text-foreground"
                        : "text-muted-foreground group-hover:text-foreground group-hover:translate-x-1"
                        }`}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      {/* Socials */}
      <ul className="mt-12 flex items-center gap-5" aria-label="Tautan sosial">
        {socials.map(({ href, label, icon: Icon }) => (
          <li key={label}>
            <Link
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              aria-label={label}
              className="text-muted-foreground transition-all duration-300 hover:text-foreground icon-hover glow rounded-full"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      </aside>
    </>
  )
}
