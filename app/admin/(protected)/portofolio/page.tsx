import { db } from "@/lib/db"
import { PortfolioForm } from "./portfolio-form"
import Image from "next/image"

export default async function AdminPortofolioPage() {
  const items = await db.portfolio.findMany({ orderBy: { order: "asc" } })

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">Portofolio</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Kelola galeri foto pengalaman: konferensi, workshop, komunitas, dsb.
      </p>

      <div className="mt-8 space-y-4">
        {items.map((item) => (
          <details key={item.id} className="rounded-lg border border-border bg-card/40 p-4">
            <summary className="flex cursor-pointer items-center gap-3">
              {item.image && (
                <Image
                  src={item.image}
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0 rounded-md object-cover"
                />
              )}
              <div className="min-w-0">
                <p className="truncate font-medium text-foreground">{item.title}</p>
                <p className="truncate text-sm text-muted-foreground">
                  {item.category} &middot; {item.year}
                </p>
              </div>
            </summary>
            <div className="mt-4 border-t border-border pt-4">
              <PortfolioForm item={item} />
            </div>
          </details>
        ))}
      </div>

      <div className="mt-10 rounded-lg border border-dashed border-border p-4">
        <h2 className="mb-3 text-sm font-semibold text-foreground">Tambah Item Baru</h2>
        <PortfolioForm order={items.length} />
      </div>
    </div>
  )
}
