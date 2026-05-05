const skillGroups = [
  {
    label: "Frontend",
    items: ["JavaScript", "React", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    label: "Backend",
    items: ["Node.js", "PostgreSQL", "Prisma", "tRPC", "GraphQL"],
  },
  {
    label: "Tooling & Cloud",
    items: ["Docker", "AWS", "Vercel", "GitHub Actions", "Turborepo"],
  },
  {
    label: "Design & UX",
    items: ["Figma", "Design Systems", "Accessibility", "Prototyping"],
  },
]

export function SectionKeahlian() {
  return (
    <section
      id="keahlian"
      aria-label="Keahlian"
      className="mt-24 scroll-mt-24 lg:scroll-mt-12"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/80 px-6 py-4 backdrop-blur lg:sr-only">
        <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
          Keahlian
        </h2>
      </div>

      <div className="hidden lg:mb-6 lg:block">
        <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
          Keahlian
        </h3>
        <div className="mt-2 h-px w-12 bg-primary" aria-hidden="true" />
      </div>

      <div className="space-y-6">
        {skillGroups.map((group, groupIndex) => (
          <div key={group.label} className="scroll-animate-right" style={{ transitionDelay: `${groupIndex * 100}ms` }}>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {group.label}
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item, itemIndex) => (
                <li key={item}>
                  <span
                    className="glow ripple rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs text-primary transition-all duration-300 hover:bg-primary/20 hover:border-primary/40 hover:scale-105 cursor-pointer"
                    style={{ transitionDelay: `${(groupIndex * 100) + (itemIndex * 50)}ms` }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
