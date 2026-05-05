const timeline = [
  {
    period: "2024 — Sekarang",
    title: "Senior Software Engineer",
    org: "Tech Company · Jakarta",
    description:
      "Memimpin pengembangan design system internal dan inisiatif aksesibilitas. Bekerja lintas tim dengan product manager, designer, dan engineer.",
    tags: ["TypeScript", "Next.js", "Design Systems"],
  },
  {
    period: "2021 — 2024",
    title: "Full Stack Engineer",
    org: "Startup SaaS · Remote",
    description:
      "Membangun platform analytics dari nol hingga 50K+ pengguna aktif. Bertanggung jawab atas infrastruktur frontend, API, dan deployment.",
    tags: ["React", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    period: "2019 — 2021",
    title: "Frontend Developer",
    org: "Digital Agency · Bandung",
    description:
      "Mengerjakan website klien skala enterprise dengan fokus pada performa, SEO, dan animasi interaktif.",
    tags: ["JavaScript", "Vue", "GSAP"],
  },
  {
    period: "2014 — 2018",
    title: "S1 Teknik Informatika",
    org: "Institut Teknologi Bandung",
    description:
      "Lulus dengan predikat cum laude. Aktif di komunitas competitive programming dan UX research lab.",
    tags: ["Cum Laude", "Algoritma", "HCI"],
  },
]

export function SectionPendidikan() {
  return (
    <section
      id="pendidikan"
      aria-label="Pengalaman dan pendidikan"
      className="mt-24 scroll-mt-24 lg:scroll-mt-12"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/80 px-6 py-4 backdrop-blur lg:sr-only">
        <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
          Pengalaman
        </h2>
      </div>

      <div className="hidden lg:mb-6 lg:block">
        <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
          Pengalaman & Pendidikan
        </h3>
        <div className="mt-2 h-px w-12 bg-primary" aria-hidden="true" />
      </div>

      <ol className="space-y-6">
        {timeline.map((item, index) => (
          <li
            key={item.title + item.period}
            className="group relative grid grid-cols-1 gap-3 rounded-lg p-4 transition-all duration-300 hover:bg-card/60 sm:grid-cols-8 sm:gap-6 scroll-animate-left hover:border-primary/30 hover:shadow-lg cursor-pointer"
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <div className="sm:col-span-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground group-hover:text-primary transition-colors">
                {item.period}
              </p>
            </div>
            <div className="sm:col-span-6">
              <h4 className="text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                {item.title}
              </h4>
              <p className="mt-0.5 text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                {item.org}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {item.tags.map((tag, tagIdx) => (
                  <li
                    key={tag}
                    className="glow ripple rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] text-primary transition-all duration-300 hover:bg-primary/20"
                    style={{ transitionDelay: `${(index * 100) + (tagIdx * 50)}ms` }}
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
