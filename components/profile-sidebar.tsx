"use client"

import Image from "next/image"
import Link from "next/link"
import { Github, Linkedin, Mail, Twitter, Instagram } from "lucide-react"

const navItems = [
  { id: "tentang", label: "Tentang" },
  { id: "biodata", label: "Biodata" },
  { id: "keahlian", label: "Keahlian" },
  { id: "proyek", label: "Proyek" },
  { id: "portofolio", label: "Portofolio" },
  { id: "pendidikan", label: "Pendidikan" },
  { id: "kontak", label: "Kontak" },
]

const socials = [
  { href: "https://github.com", label: "GitHub", icon: Github },
  { href: "https://linkedin.com", label: "LinkedIn", icon: Linkedin },
  { href: "https://twitter.com", label: "Twitter", icon: Twitter },
  { href: "https://instagram.com", label: "Instagram", icon: Instagram },
  { href: "mailto:hello@aryapratama.dev", label: "Email", icon: Mail },
]

export function ProfileSidebar({ activeSection }: { activeSection: string }) {
  return (
    <aside className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
      <div>
        {/* Avatar + Status */}
        <div className="flex items-center gap-4">
          <div className="group relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-primary/30 ring-offset-2 ring-offset-background transition-all duration-300 hover:ring-primary/60 hover:scale-105">
            <Image
              src="/profile.jpg"
              alt="Foto profil Arya Pratama"
              fill
              sizes="64px"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary animate-pulse">
              Tersedia untuk proyek digitalisasi
            </span>
            <span className="mt-1 inline-flex items-center gap-2 text-xs text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Berbasis di Banda Aceh, Indonesia
            </span>
          </div>
        </div>

        {/* Name & Title */}
        <h1 className="mt-8 text-balance text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
          <span className="bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            Adam Tri Wibowo
          </span>
        </h1>
        <h2 className="mt-3 text-lg font-medium text-foreground sm:text-xl">
          Project Manager & Technopreneur
        </h2>
        <p className="mt-4 max-w-xs text-pretty leading-relaxed text-muted-foreground">
          Membangun produk digital yang scalable, aksesibel, dan berfokus pada
          pengalaman pengguna terbaik.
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
  )
}
