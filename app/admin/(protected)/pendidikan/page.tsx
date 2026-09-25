import { db } from "@/lib/db"
import { TimelineForm } from "../timeline-form"

export default async function AdminPendidikanPage() {
  const items = await db.timeline.findMany({
    where: { category: "pendidikan" },
    orderBy: { order: "asc" },
  })

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">Pendidikan & Pengalaman</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Riwayat pekerjaan dan pendidikan yang tampil di halaman portofolio.
      </p>

      <div className="mt-8 space-y-4">
        {items.map((item) => (
          <details key={item.id} className="rounded-lg border border-border bg-card/40 p-4">
            <summary className="cursor-pointer">
              <span className="font-medium text-foreground">{item.title}</span>
              <span className="ml-2 text-sm text-muted-foreground">
                {item.org} &middot; {item.period}
              </span>
            </summary>
            <div className="mt-4 border-t border-border pt-4">
              <TimelineForm category="pendidikan" item={item} />
            </div>
          </details>
        ))}
      </div>

      <div className="mt-10 rounded-lg border border-dashed border-border p-4">
        <h2 className="mb-3 text-sm font-semibold text-foreground">Tambah Riwayat Baru</h2>
        <TimelineForm category="pendidikan" order={items.length} />
      </div>
    </div>
  )
}
