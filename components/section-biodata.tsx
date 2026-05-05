import {
  Briefcase,
  Calendar,
  GraduationCap,
  Languages,
  MapPin,
  User,
  Mail,
  Phone,
} from "lucide-react"

const biodata = [
  { icon: User, label: "Nama Lengkap", value: "Adam Tri Wibowo" },
  { icon: Calendar, label: "Agama", value: "Islam" },
  { icon: MapPin, label: "Domisili", value: "Banda Aceh, Indonesia" },
  { icon: Briefcase, label: "Profesi", value: "Pranata Komputer & Technopreneur" },
  { icon: GraduationCap, label: "Pendidikan", value: "S1 Teknik Informatika" },
  { icon: Languages, label: "Bahasa", value: "Indonesia, Inggris" },
  { icon: Mail, label: "Email", value: "adam.bowo@gmail.com" },
  { icon: Phone, label: "Telepon", value: "+62 852 7748 4818" },
]

export function SectionBiodata() {
  return (
    <section
      id="biodata"
      aria-label="Biodata diri"
      className="mt-24 scroll-mt-24 lg:scroll-mt-12"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/80 px-6 py-4 backdrop-blur lg:sr-only">
        <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
          Biodata
        </h2>
      </div>

      <div className="hidden lg:mb-6 lg:block">
        <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
          Biodata
        </h3>
        <div className="mt-2 h-px w-12 bg-primary" aria-hidden="true" />
      </div>

      <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
        {biodata.map(({ icon: Icon, label, value }, index) => (
          <div
            key={label}
            className="group scroll-animate-left glass-card rounded-lg border border-border/50 bg-card/40 p-4 transition-all duration-300 hover:border-primary/40 hover:bg-card hover:scale-[1.02] cursor-pointer"
            style={{ transitionDelay: `${index * 50}ms` }}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="flex flex-col mt-3">
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {label}
              </dt>
              <dd className="mt-1 text-sm font-medium text-foreground">
                {value}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  )
}
