import type { Tentang } from "@/lib/generated/prisma/client"

export function SectionTentang({ tentang }: { tentang: Tentang | null }) {
  const paragraphs: string[] = tentang ? JSON.parse(tentang.content) : []

  return (
    <section
      id="tentang"
      aria-label="Tentang saya"
      className="scroll-mt-24 lg:scroll-mt-12"
    >
      {/* Mobile heading */}
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/80 px-6 py-4 backdrop-blur lg:sr-only">
        <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
          Tentang
        </h2>
      </div>

      <div className="space-y-4 text-pretty leading-relaxed text-muted-foreground">
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="scroll-animate transition-all duration-500"
            style={{ transitionDelay: `${index * 100}ms` }}
            dangerouslySetInnerHTML={{ __html: paragraph }}
          />
        ))}
      </div>
    </section>
  )
}
