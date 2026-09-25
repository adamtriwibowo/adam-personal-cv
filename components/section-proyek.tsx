"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import {
  Building2,
  CircleCheck,
  CircleDashed,
  CircleDot,
  ImageIcon,
  Wallet,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import type { Project } from "@/lib/generated/prisma/client"

type ProjectStatus = "Selesai" | "Berjalan" | "Tahap Perencanaan"

const statusStyle: Record<
  string,
  { className: string; icon: React.ComponentType<{ className?: string }> }
> = {
  Selesai: {
    className: "border-primary/30 bg-primary/10 text-primary",
    icon: CircleCheck,
  },
  Berjalan: {
    className: "border-amber-400/30 bg-amber-400/10 text-amber-400",
    icon: CircleDot,
  },
  "Tahap Perencanaan": {
    className: "border-muted-foreground/30 bg-muted/40 text-muted-foreground",
    icon: CircleDashed,
  },
}

const defaultStatusStyle = {
  className: "border-muted-foreground/30 bg-muted/40 text-muted-foreground",
  icon: CircleDashed,
}

function formatRupiah(value: number) {
  if (value >= 1_000_000_000) {
    const inMilyar = value / 1_000_000_000
    return `Rp ${inMilyar.toLocaleString("id-ID", {
      minimumFractionDigits: inMilyar % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    })} M`
  }
  if (value >= 1_000_000) {
    return `Rp ${(value / 1_000_000).toLocaleString("id-ID")} Jt`
  }
  return `Rp ${value.toLocaleString("id-ID")}`
}

export function SectionProyek({ projects }: { projects: Project[] }) {
  const companies = useMemo(() => {
    const map = new Map<string, number>()
    projects.forEach((p) => {
      map.set(p.company, (map.get(p.company) ?? 0) + 1)
    })
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }))
  }, [projects])

  const [activeFilter, setActiveFilter] = useState<string>("Semua")
  const [previewProject, setPreviewProject] = useState<Project | null>(null)

  const filtered = useMemo(() => {
    if (activeFilter === "Semua") return projects
    return projects.filter((p) => p.company === activeFilter)
  }, [activeFilter, projects])

  // Group by company
  const grouped = useMemo(() => {
    const map = new Map<string, Project[]>()
    filtered.forEach((p) => {
      if (!map.has(p.company)) map.set(p.company, [])
      map.get(p.company)!.push(p)
    })
    return Array.from(map.entries())
  }, [filtered])

  const totalValue = useMemo(
    () => filtered.reduce((acc, p) => acc + p.value, 0),
    [filtered],
  )

  return (
    <section
      id="proyek"
      aria-label="Pengalaman Proyek"
      className="mt-24 scroll-mt-24 lg:scroll-mt-12"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/80 px-6 py-4 backdrop-blur lg:sr-only">
        <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
          Pengalaman Proyek
        </h2>
      </div>

      <div className="hidden lg:mb-6 lg:block">
        <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
          Pengalaman Proyek
        </h3>
        <div className="mt-2 h-px w-12 bg-primary" aria-hidden="true" />
      </div>

      {/* Stats bar */}
      <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-lg border border-border bg-card/50 px-4 py-3 glass-card">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-primary" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Perusahaan
          </span>
          <span className="font-mono text-sm font-semibold text-foreground">
            {companies.length}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <CircleCheck className="h-4 w-4 text-primary" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Proyek
          </span>
          <span className="font-mono text-sm font-semibold text-foreground">
            {filtered.length}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Wallet className="h-4 w-4 text-primary" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Total Nilai
          </span>
          <span className="font-mono text-sm font-semibold text-primary">
            {formatRupiah(totalValue)}
          </span>
        </div>
      </div>

      {/* Filter chips */}
      <div
        role="tablist"
        aria-label="Filter berdasarkan perusahaan"
        className="mb-8 flex flex-wrap gap-2"
      >
        <FilterChip
          label="Semua"
          count={projects.length}
          active={activeFilter === "Semua"}
          onClick={() => setActiveFilter("Semua")}
        />
        {companies.map((c) => (
          <FilterChip
            key={c.name}
            label={c.name}
            count={c.count}
            active={activeFilter === c.name}
            onClick={() => setActiveFilter(c.name)}
          />
        ))}
      </div>

      {/* Grouped project list - re-mount on filter change for staggered animation */}
      <div key={activeFilter} className="space-y-10">
        {grouped.map(([company, items], groupIdx) => {
          const subtotal = items.reduce((a, b) => a + b.value, 0)
          return (
            <div 
              key={company} 
              style={{
                animation: "proyek-in 400ms ease-out both",
                animationDelay: `${groupIdx * 80}ms`,
              }}
            >
              <header className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-2">
                <h4 className="text-base font-semibold text-foreground">
                  {company}
                </h4>
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {items.length} proyek &middot; {formatRupiah(subtotal)}
                </span>
              </header>

              <ol className="space-y-4">
                {items.map((p, idx) => {
                  const style = statusStyle[p.status] ?? defaultStatusStyle
                  const StatusIcon = style.icon
                  return (
                    <li key={p.id}>
                      <article className="group relative rounded-lg border border-border bg-card/40 p-5 transition-all duration-300 hover:border-primary/40 hover:bg-card/80 hover:scale-[1.01] hover:shadow-[0_8px_30px_-12px_rgba(56,189,248,0.15)] cursor-pointer glass-card">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex-1 min-w-[60%]">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                                {p.year} &middot; {p.role}
                              </span>
                            </div>
                            <h5 className="mt-1 text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                              {p.packageName}
                            </h5>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${style.className}`}
                          >
                            <StatusIcon className="h-3 w-3" aria-hidden="true" />
                            {p.status}
                          </span>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {p.description}
                        </p>

                        <dl className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border/60 pt-3">
                          <div className="flex items-center gap-2">
                            <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                              Nilai Proyek
                            </dt>
                            <dd className="font-mono text-sm font-semibold text-primary">
                              {formatRupiah(p.value)}
                            </dd>
                          </div>

                          <button
                            type="button"
                            onClick={() => setPreviewProject(p)}
                            aria-label={`Lihat gambar proyek ${p.packageName}`}
                            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/50 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary glow ripple"
                          >
                            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            Lihat Gambar
                          </button>
                        </dl>
                      </article>
                    </li>
                  )
                })}
              </ol>
            </div>
          )
        })}
      </div>

      {/* Image preview dialog (1:1 ratio) */}
      <Dialog
        open={previewProject !== null}
        onOpenChange={(open) => {
          if (!open) setPreviewProject(null)
        }}
      >
        <DialogContent className="max-w-[92vw] sm:max-w-md md:max-w-lg lg:max-w-xl border-border bg-card p-0 overflow-hidden">
          <DialogHeader className="px-5 pt-5">
            <DialogTitle className="text-base font-semibold text-foreground">
              {previewProject?.packageName ?? "Pratinjau Proyek"}
            </DialogTitle>
            <DialogDescription className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {previewProject?.company} &middot; {previewProject?.year}
            </DialogDescription>
          </DialogHeader>

          {previewProject && (
            <div className="px-5 pb-5">
              <AspectRatio
                ratio={1}
                className="overflow-hidden rounded-md border border-border bg-muted"
              >
                <Image
                  src={previewProject.image || "/placeholder.svg"}
                  alt={`Gambar pekerjaan ${previewProject.packageName} di ${previewProject.company}`}
                  fill
                  sizes="(max-width: 768px) 92vw, 576px"
                  className="object-cover"
                  priority
                />
              </AspectRatio>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}

function FilterChip({
  label,
  count,
  active,
  onClick,
}: {
  label: string
  count: number
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs transition-all ${active
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border bg-card/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"
        }`}
    >
      <span>{label}</span>
      <span
        className={`rounded-full px-1.5 py-0.5 text-[10px] ${active
          ? "bg-primary-foreground/20 text-primary-foreground"
          : "bg-muted text-muted-foreground"
          }`}
      >
        {count}
      </span>
    </button>
  )
}
