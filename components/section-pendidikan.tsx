import type { Timeline } from "@/lib/generated/prisma/client"

export function SectionPendidikan({ timeline }: { timeline: Timeline[] }) {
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

      <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {timeline.map((item, index) => {
          const tags: string[] = JSON.parse(item.tags)
          return (
            <li
              key={item.id}
              className="group relative flex flex-col gap-2 rounded-lg border border-border/50 bg-card/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-card/60 hover:border-primary/30 hover:shadow-lg scroll-animate-left cursor-pointer"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground group-hover:text-primary transition-colors">
                {item.period}
              </p>
              <h4 className="text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                {item.title}
              </h4>
              <p className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                {item.org}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              <ul className="mt-1 flex flex-wrap gap-2">
                {tags.map((tag, tagIdx) => (
                  <li
                    key={tag}
                    className="glow ripple rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] text-primary transition-all duration-300 hover:bg-primary/20"
                    style={{ transitionDelay: `${(index * 100) + (tagIdx * 50)}ms` }}
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
