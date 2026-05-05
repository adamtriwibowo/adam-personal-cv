export function SectionTentang() {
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
        <p className="scroll-animate transition-all duration-500">
          Saya seorang <span className="font-medium text-foreground">Software Engineer</span> dan{" "}
          <span className="font-medium text-foreground">Tech Lead</span> yang berfokus
          membangun produk digital modern dengan perpaduan desain yang matang dan
          teknik rekayasa yang kokoh. Bagi saya, antarmuka yang baik bukan sekadar
          tampilan—ia adalah jembatan antara teknologi dan manusia.
        </p>
        <p className="scroll-animate transition-all duration-500 delay-100">
          Saat ini saya bekerja sebagai{" "}
          <span className="font-medium text-foreground">
            Senior Software Engineer di sebuah perusahaan teknologi
          </span>
          , kepemimpinan tim kecil yang berdedikasi pada{" "}
          <span className="font-medium text-foreground">design systems</span>,{" "}
          <span className="font-medium text-foreground">aksesibilitas</span>, dan{" "}
          <span className="font-medium text-foreground">platform engineering</span>.
        </p>
        <p className="scroll-animate transition-all duration-500 delay-200">
          Sebelumnya saya pernah membangun perangkat lunak lintas industri—mulai
          dari startup fintech, agensi digital, hingga produk SaaS skala
          internasional. Di waktu luang, saya menulis artikel teknis, mentoring
          developer junior, dan eksplorasi side project yang menyenangkan.
        </p>
      </div>
    </section>
  )
}
