import Link from "next/link"
import { getSession, requireAdmin } from "@/lib/auth"
import { logoutAction } from "@/lib/actions/auth"
import { Toaster } from "@/components/ui/sonner"
import { LayoutDashboard, User, FileText, IdCard, Sparkles, Briefcase, Images, GraduationCap, Users, LogOut, ExternalLink } from "lucide-react"

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/profile", label: "Profil", icon: User },
  { href: "/admin/tentang", label: "Tentang", icon: FileText },
  { href: "/admin/biodata", label: "Biodata", icon: IdCard },
  { href: "/admin/keahlian", label: "Keahlian", icon: Sparkles },
  { href: "/admin/proyek", label: "Proyek", icon: Briefcase },
  { href: "/admin/portofolio", label: "Portofolio", icon: Images },
  { href: "/admin/pendidikan", label: "Pendidikan", icon: GraduationCap },
  { href: "/admin/organisasi", label: "Organisasi", icon: Users },
]

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await requireAdmin()

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-border bg-card/40 p-4 lg:flex lg:flex-col">
          <div className="mb-6 px-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Admin Panel
            </p>
            <p className="mt-1 text-sm text-muted-foreground truncate">
              {session.email}
            </p>
          </div>

          <nav className="flex-1 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="mt-4 space-y-1 border-t border-border pt-4">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Lihat Situs
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Keluar
              </button>
            </form>
          </div>
        </aside>

        <main className="flex-1 overflow-x-hidden p-6 lg:p-10">
          <div className="mx-auto max-w-4xl">{children}</div>
        </main>
      </div>
      <Toaster />
    </div>
  )
}
