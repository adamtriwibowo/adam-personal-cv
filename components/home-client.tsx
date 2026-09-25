"use client"

import { useEffect, useRef, useState } from "react"
import { ProfileSidebar } from "@/components/profile-sidebar"
import { SectionTentang } from "@/components/section-tentang"
import { SectionBiodata } from "@/components/section-biodata"
import { SectionKeahlian } from "@/components/section-keahlian"
import { SectionProyek } from "@/components/section-proyek"
import { SectionPortofolio } from "@/components/section-portofolio"
import { SectionPendidikan } from "@/components/section-pendidikan"
import { SectionOrganisasi } from "@/components/section-organisasi"
import { SectionKontak } from "@/components/section-kontak"
import type { HomeData } from "@/lib/queries"

const SECTION_IDS = [
  "tentang",
  "biodata",
  "keahlian",
  "proyek",
  "portofolio",
  "pendidikan",
  "organisasi",
  "kontak",
]

export function HomeClient({ data }: { data: HomeData }) {
  const [activeSection, setActiveSection] = useState<string>("tentang")
  const [scrollProgress, setScrollProgress] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Page load entrance
  useEffect(() => {
    setLoaded(true)
  }, [])

  // Active section observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0,
      }
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  // Mouse spotlight follow
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`)
      el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`)
    }
    window.addEventListener("mousemove", handleMove)
    return () => window.removeEventListener("mousemove", handleMove)
  }, [])

  // Scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (scrollTop / docHeight) * 100
      setScrollProgress(progress)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Scroll-triggered animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      {
        rootMargin: "0px 0px -100px 0px",
        threshold: 0.1,
      }
    )

    document.querySelectorAll(".scroll-animate, .scroll-animate-left, .scroll-animate-right, .scroll-animate-scale").forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      className={`spotlight-bg relative min-h-screen bg-background leading-relaxed text-foreground selection:bg-primary/30 selection:text-primary ${loaded ? 'animate-hero' : 'opacity-0'}`}
    >
      {/* Network Connection Background */}
      <div className="network-bg -z-10" aria-hidden="true">
        <div className="network-dots" />
        <div className="network-lines" />
        <div className="network-grid" />
        <div className="network-pulse" />
        <div className="network-pulse" />
        <div className="network-pulse" />
        <div className="network-pulse" />
        <div className="network-pulse" />
        <div className="network-pulse" />
      </div>

      {/* Scroll Progress Bar */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Decorative gradient blobs with parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="animate-float absolute -top-40 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
        <div className="animate-float-delayed absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
        >
          Lewati ke konten
        </a>

        <div className="lg:flex lg:justify-between lg:gap-10">
          <ProfileSidebar activeSection={activeSection} profile={data.profile} />

          <main id="main" className="pt-24 lg:w-[62%] lg:py-24">
            <SectionTentang tentang={data.tentang} />
            <SectionBiodata items={data.biodata} />
            <SectionKeahlian groups={data.skillGroups} />
            <SectionProyek projects={data.projects} />
            <SectionPortofolio items={data.portfolio} />
            <SectionPendidikan timeline={data.pendidikan} />
            <SectionOrganisasi timeline={data.organisasi} />
            <SectionKontak profile={data.profile} />
          </main>
        </div>
      </div>
    </div>
  )
}
