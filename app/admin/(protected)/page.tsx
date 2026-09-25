import Link from "next/link"
import { db } from "@/lib/db"
import { User, FileText, IdCard, Sparkles, Briefcase, Images, GraduationCap, Users } from "lucide-react"

export default async function AdminDashboardPage() {
  const [profile, biodataCount, skillGroupCount, projectCount, portfolioCount, pendidikanCount, organisasiCount] =
    await Promise.all([
      db.profile.findFirst(),
      db.biodata.count(),
      db.skillGroup.count(),
      db.project.count(),
      db.portfolio.count(),
      db.timeline.count({ where: { category: "pendidikan" } }),
      db.timeline.count({ where: { category: "organisasi" } }),
    ])

  const cards = [
    { href: "/admin/profile", label: "Profil", icon: User, desc: profile?.name ?? "Belum diisi" },
    { href: "/admin/tentang", label: "Tentang", icon: FileText, desc: "Paragraf pengantar" },
    { href: "/admin/biodata", label: "Biodata", icon: IdCard, desc: `${biodataCount} item` },
    { href: "/admin/keahlian", label: "Keahlian", icon: Sparkles, desc: `${skillGroupCount} grup` },
    { href: "/admin/proyek", label: "Proyek", icon: Briefcase, desc: `${projectCount} proyek` },
    { href: "/admin/portofolio", label: "Portofolio", icon: Images, desc: `${portfolioCount} item` },
    { href: "/admin/pendidikan", label: "Pendidikan", icon: GraduationCap, desc: `${pendidikanCount} riwayat` },
    { href: "/admin/organisasi", label: "Organisasi", icon: Users, desc: `${organisasiCount} riwayat` },
  ]

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Kelola seluruh konten yang tampil di halaman portofolio.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {cards.map(({ href, label, icon: Icon, desc }) => (
          <Link
            key={href}
            href={href}
            className="group flex items-center gap-4 rounded-lg border border-border bg-card/40 p-4 transition-all duration-200 hover:border-primary/40 hover:bg-card/70"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-medium text-foreground group-hover:text-primary">{label}</p>
              <p className="truncate text-sm text-muted-foreground">{desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
