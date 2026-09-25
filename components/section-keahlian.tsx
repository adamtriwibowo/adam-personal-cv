import type { Skill, SkillGroup } from "@/lib/generated/prisma/client"

type SkillGroupWithItems = SkillGroup & { items: Skill[] }

export function SectionKeahlian({ groups }: { groups: SkillGroupWithItems[] }) {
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {groups.map((group, groupIndex) => (
          <div
            key={group.id}
            className="scroll-animate-right rounded-lg border border-border/50 bg-card/40 p-4 transition-all duration-300 hover:border-primary/30 hover:bg-card/60 hover:shadow-lg"
            style={{ transitionDelay: `${groupIndex * 100}ms` }}
          >
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {group.label}
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item, itemIndex) => (
                <li key={item.id}>
                  <span
                    className="glow ripple rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs text-primary transition-all duration-300 hover:bg-primary/20 hover:border-primary/40 hover:scale-105 cursor-pointer"
                    style={{ transitionDelay: `${(groupIndex * 100) + (itemIndex * 50)}ms` }}
                  >
                    {item.name}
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
