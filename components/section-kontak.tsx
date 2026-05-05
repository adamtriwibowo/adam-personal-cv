import Link from "next/link"
import { ArrowUpRight, Mail } from "lucide-react"

export function SectionKontak() {
  return (
    <section
      id="kontak"
      aria-label="Kontak"
      className="mt-24 scroll-mt-24 lg:scroll-mt-12"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/80 px-6 py-4 backdrop-blur lg:sr-only">
        <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
          Kontak
        </h2>
      </div>

      <div className="hidden lg:mb-6 lg:block">
        <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
          Mari Berkolaborasi
        </h3>
        <div className="mt-2 h-px w-12 bg-primary" aria-hidden="true" />
      </div>

      <div className="rounded-2xl border border-border/60 bg-card/40 p-6 sm:p-8 scroll-animate-scale glass-card">
        <p className="text-balance text-lg leading-relaxed text-foreground">
          Tertarik bekerja sama, berdiskusi tentang teknologi, atau sekadar
          menyapa? Saya selalu terbuka untuk kesempatan baru dan obrolan yang
          menarik.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="mailto:hello@aryapratama.dev"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_-10px_rgba(56,189,248,0.35)] magnetic ripple"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            hello@aryapratama.dev
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
          <Link
            href="/cv.pdf"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-all duration-300 hover:border-primary hover:text-primary hover:-translate-y-1 glow ripple"
          >
            Unduh CV
          </Link>
        </div>
      </div>

      <footer className="mt-16 border-t border-border/60 pt-6">
        <p className="font-mono text-xs leading-relaxed text-muted-foreground">
          Dirancang dengan{" "}
          <span className="text-primary">Next.js</span> &{" "}
          <span className="text-primary">Tailwind CSS</span>. Diketik dengan
          rapi di Visual Studio Code, dideploy melalui Vercel. Semua tipografi
          menggunakan Inter dan JetBrains Mono.
        </p>
        <p className="mt-2 font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} Arya Pratama. Seluruh hak cipta dilindungi.
        </p>
      </footer>
    </section>
  )
}
