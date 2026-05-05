"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { Calendar, Layers, MapPin, Search } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { AspectRatio } from "@/components/ui/aspect-ratio"

type Category =
  | "Konferensi"
  | "Workshop"
  | "Komunitas"
  | "Penghargaan"
  | "Mentoring"
  | "Podcast"

type GalleryItem = {
  id: string
  image: string
  title: string
  description: string
  year: string
  location: string
  category: Category
}

const items: GalleryItem[] = [
  {
    id: "g1",
    image: "/portfolio/keynote-jcc.jpg",
    title: "Keynote Speaker — TechFest Nusantara",
    description:
      "Membawakan keynote 'Scaling Frontend di Era AI' di hadapan 2.500+ peserta dari berbagai industri.",
    year: "2024",
    location: "Jakarta Convention Center",
    category: "Konferensi",
  },
  {
    id: "g2",
    image: "/portfolio/workshop-bandung.jpg",
    title: "Workshop Next.js & Server Components",
    description:
      "Memfasilitasi workshop intensif 2 hari untuk 30 frontend engineer dari startup lokal Bandung.",
    year: "2024",
    location: "Bandung Digital Valley",
    category: "Workshop",
  },
  {
    id: "g3",
    image: "/portfolio/devfest-singapore.jpg",
    title: "GDG DevFest Asia",
    description:
      "Sesi technical talk tentang edge computing dan praktik developer experience di booth Indonesia.",
    year: "2023",
    location: "Marina Bay Sands, Singapura",
    category: "Konferensi",
  },
  {
    id: "g4",
    image: "/portfolio/award-jakarta.jpg",
    title: "Indonesia Developer Awards",
    description:
      "Menerima penghargaan kategori 'Tech Lead of the Year' atas kontribusi pada modernisasi sistem perbankan.",
    year: "2024",
    location: "Hotel Mulia, Jakarta",
    category: "Penghargaan",
  },
  {
    id: "g5",
    image: "/portfolio/meetup-surabaya.jpg",
    title: "JavaScript Surabaya Meetup",
    description:
      "Berbagi pengalaman migrasi monolith ke microservices bersama komunitas developer Surabaya.",
    year: "2023",
    location: "Spazio Tower, Surabaya",
    category: "Komunitas",
  },
  {
    id: "g6",
    image: "/portfolio/hackathon-yogya.jpg",
    title: "Juri Hackathon Garuda Hacks",
    description:
      "Menjadi juri teknis pada hackathon 48 jam dengan 120+ peserta dari kampus se-Indonesia.",
    year: "2024",
    location: "UGM, Yogyakarta",
    category: "Mentoring",
  },
  {
    id: "g7",
    image: "/portfolio/podcast-jakarta.jpg",
    title: "Podcast Ngoding Sambil Ngopi",
    description:
      "Episode tentang karier engineer Indonesia di perusahaan multinasional & strategi growth path.",
    year: "2025",
    location: "Studio Kemang, Jakarta",
    category: "Podcast",
  },
  {
    id: "g8",
    image: "/portfolio/mentor-bali.jpg",
    title: "Mentor Bootcamp Hacktiv8",
    description:
      "Mendampingi 18 peserta bootcamp full-stack selama 12 minggu hingga tahap demo day final project.",
    year: "2023",
    location: "Canggu, Bali",
    category: "Mentoring",
  },
  {
    id: "g9",
    image: "/portfolio/panel-jakarta.jpg",
    title: "Panel Diskusi Future of Web",
    description:
      "Diskusi panel bersama CTO startup tentang adopsi AI tooling dan dampaknya pada DX.",
    year: "2025",
    location: "Sudirman, Jakarta",
    category: "Konferensi",
  },
  {
    id: "g10",
    image: "/portfolio/community-bandung.jpg",
    title: "ReactJS Bandung Anniversary",
    description:
      "Co-organizer acara perayaan 5 tahun komunitas ReactJS Bandung dengan 200+ partisipan.",
    year: "2022",
    location: "Telkom University, Bandung",
    category: "Komunitas",
  },
  {
    id: "g11",
    image: "/portfolio/keynote-kuala.jpg",
    title: "Asia Pacific Tech Summit",
    description:
      "Keynote internasional tentang arsitektur sistem yang resilient pada skala enterprise.",
    year: "2025",
    location: "KLCC, Kuala Lumpur",
    category: "Konferensi",
  },
  {
    id: "g12",
    image: "/portfolio/award-malang.jpg",
    title: "Pemenang Hackathon Telkom",
    description:
      "Tim 'Sinergi Code' meraih juara 1 dengan solusi automasi monitoring infrastruktur.",
    year: "2022",
    location: "Malang, Jawa Timur",
    category: "Penghargaan",
  },
]

const FILTERS: Array<"Semua" | Category> = [
  "Semua",
  "Konferensi",
  "Workshop",
  "Komunitas",
  "Penghargaan",
  "Mentoring",
  "Podcast",
]

const categoryAccent: Record<Category, string> = {
  Konferensi: "border-primary/40 bg-primary/10 text-primary",
  Workshop: "border-amber-400/40 bg-amber-400/10 text-amber-400",
  Komunitas: "border-emerald-400/40 bg-emerald-400/10 text-emerald-400",
  Penghargaan: "border-rose-400/40 bg-rose-400/10 text-rose-400",
  Mentoring: "border-sky-400/40 bg-sky-400/10 text-sky-400",
  Podcast: "border-fuchsia-400/40 bg-fuchsia-400/10 text-fuchsia-400",
}

export function SectionPortofolio() {
  const [activeFilter, setActiveFilter] = useState<"Semua" | Category>("Semua")
  const [preview, setPreview] = useState<GalleryItem | null>(null)

  const counts = useMemo(() => {
    const map = new Map<string, number>()
    map.set("Semua", items.length)
    items.forEach((it) => {
      map.set(it.category, (map.get(it.category) ?? 0) + 1)
    })
    return map
  }, [])

  const filtered = useMemo(() => {
    if (activeFilter === "Semua") return items
    return items.filter((it) => it.category === activeFilter)
  }, [activeFilter])

  return (
    <section
      id="portofolio"
      aria-label="Portofolio Galeri Pengalaman"
      className="mt-24 scroll-mt-24 lg:scroll-mt-12"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/80 px-6 py-4 backdrop-blur lg:sr-only">
        <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
          Portofolio
        </h2>
      </div>

      <div className="hidden lg:mb-6 lg:block">
        <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
          Portofolio
        </h3>
        <div className="mt-2 h-px w-12 bg-primary" aria-hidden="true" />
      </div>

      <p className="mb-6 max-w-xl text-sm leading-relaxed text-muted-foreground scroll-animate">
        Galeri foto pengalaman profesional: berbicara di konferensi,
        memfasilitasi workshop, terlibat di komunitas, dan momen-momen
        penghargaan dari berbagai kota.
      </p>

      {/* Filter chips */}
      <div
        role="tablist"
        aria-label="Filter berdasarkan kategori"
        className="mb-8 flex flex-wrap gap-2"
      >
        {FILTERS.map((f) => {
          const active = activeFilter === f
          const count = counts.get(f) ?? 0
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveFilter(f)}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs transition-all duration-300 ${
                active
                  ? "border-primary bg-primary text-primary-foreground shadow-[0_0_0_3px_rgba(56,189,248,0.15)]"
                  : "border-border bg-card/40 text-muted-foreground hover:-translate-y-0.5 hover:border-primary/40 hover:text-foreground magnetic"
              }`}
            >
              <span>{f}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  active
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Gallery grid with re-mount keyed on filter for stagger animation */}
      <div
        key={activeFilter}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {filtered.map((it, idx) => (
          <article
            key={it.id}
            style={{
              animation: "portofolio-in 500ms ease-out both",
              animationDelay: `${idx * 70}ms`,
            }}
            className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card/40 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-card hover:shadow-[0_8px_30px_-12px_rgba(56,189,248,0.25)] cursor-pointer glass-card"
          >
            {/* Photo */}
            <button
              type="button"
              onClick={() => setPreview(it)}
              aria-label={`Perbesar foto: ${it.title}`}
              className="relative block w-full overflow-hidden bg-muted transition-transform duration-500 group-hover:scale-105"
            >
              <AspectRatio ratio={4 / 3}>
                <Image
                  src={it.image || "/placeholder.svg"}
                  alt={it.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Gradient overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent opacity-90"
                />
                {/* Category badge */}
                <span
                  className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider backdrop-blur-sm ${categoryAccent[it.category]}`}
                >
                  <Layers className="h-3 w-3" aria-hidden="true" />
                  {it.category}
                </span>
                {/* Zoom hint */}
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-border/60 bg-background/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-foreground opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Search className="h-3 w-3" aria-hidden="true" />
                  Perbesar
                </span>
              </AspectRatio>
            </button>

            {/* Content */}
            <div className="flex flex-1 flex-col gap-3 p-4">
              <h4 className="text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                {it.title}
              </h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {it.description}
              </p>
              <dl className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border/60 pt-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Calendar
                    className="h-3.5 w-3.5 text-primary"
                    aria-hidden="true"
                  />
                  <dt className="sr-only">Tahun</dt>
                  <dd>{it.year}</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin
                    className="h-3.5 w-3.5 text-primary"
                    aria-hidden="true"
                  />
                  <dt className="sr-only">Lokasi</dt>
                  <dd>{it.location}</dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="rounded-lg border border-dashed border-border bg-card/40 p-6 text-center text-sm text-muted-foreground">
          Belum ada item pada kategori ini.
        </p>
      )}

      {/* Preview Dialog */}
      <Dialog
        open={preview !== null}
        onOpenChange={(open) => {
          if (!open) setPreview(null)
        }}
      >
        <DialogContent className="max-w-[92vw] overflow-hidden border-border bg-card p-0 sm:max-w-md md:max-w-lg lg:max-w-2xl">
          <DialogHeader className="px-5 pt-5">
            <DialogTitle className="text-base font-semibold text-foreground">
              {preview?.title ?? "Pratinjau"}
            </DialogTitle>
            <DialogDescription className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {preview?.year} &middot; {preview?.location}
            </DialogDescription>
          </DialogHeader>
          {preview && (
            <div className="px-5 pb-5">
              <AspectRatio
                ratio={4 / 3}
                className="overflow-hidden rounded-md border border-border bg-muted"
              >
                <Image
                  src={preview.image || "/placeholder.svg"}
                  alt={preview.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 700px"
                  className="object-cover"
                  priority
                />
              </AspectRatio>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {preview.description}
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Local keyframes */}
      <style jsx>{`
        @keyframes portofolio-in {
          0% {
            opacity: 0;
            transform: translateY(16px) scale(0.96);
            filter: blur(6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }
      `}</style>
    </section>
  )
}
