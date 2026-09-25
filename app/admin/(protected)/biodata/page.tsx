import { db } from "@/lib/db"
import { upsertBiodataAction, deleteBiodataAction } from "@/lib/actions/biodata"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"

const ICONS = ["User", "Calendar", "MapPin", "Briefcase", "GraduationCap", "Languages", "Mail", "Phone"]

export default async function AdminBiodataPage() {
  const items = await db.biodata.findMany({ orderBy: { order: "asc" } })

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">Biodata</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Daftar item biodata yang tampil sebagai kartu di halaman portofolio.
      </p>

      <div className="mt-8 space-y-3">
        {items.map((item) => (
          <form
            key={item.id}
            action={upsertBiodataAction}
            className="grid grid-cols-1 items-end gap-3 rounded-lg border border-border bg-card/40 p-4 sm:grid-cols-[1fr_1fr_1fr_auto_auto]"
          >
            <input type="hidden" name="id" value={item.id} />
            <div className="space-y-1.5">
              <Label>Label</Label>
              <Input name="label" defaultValue={item.label} required />
            </div>
            <div className="space-y-1.5">
              <Label>Nilai</Label>
              <Input name="value" defaultValue={item.value} required />
            </div>
            <div className="space-y-1.5">
              <Label>Icon</Label>
              <select
                name="icon"
                defaultValue={item.icon}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
              >
                {ICONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Urutan</Label>
              <Input name="order" type="number" defaultValue={item.order} className="w-20" />
            </div>
            <div className="flex gap-2">
              <Button type="submit" size="sm">
                Simpan
              </Button>
              <Button type="submit" formAction={deleteBiodataAction} size="sm" variant="outline">
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </form>
        ))}
      </div>

      <div className="mt-10 rounded-lg border border-dashed border-border p-4">
        <h2 className="mb-3 text-sm font-semibold text-foreground">Tambah Item Baru</h2>
        <form
          action={upsertBiodataAction}
          className="grid grid-cols-1 items-end gap-3 sm:grid-cols-[1fr_1fr_1fr_auto_auto]"
        >
          <div className="space-y-1.5">
            <Label>Label</Label>
            <Input name="label" placeholder="Nama Lengkap" required />
          </div>
          <div className="space-y-1.5">
            <Label>Nilai</Label>
            <Input name="value" placeholder="Adam Tri Wibowo" required />
          </div>
          <div className="space-y-1.5">
            <Label>Icon</Label>
            <select
              name="icon"
              defaultValue="User"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
            >
              {ICONS.map((icon) => (
                <option key={icon} value={icon}>
                  {icon}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <Label>Urutan</Label>
            <Input name="order" type="number" defaultValue={items.length} className="w-20" />
          </div>
          <Button type="submit" size="sm">
            Tambah
          </Button>
        </form>
      </div>
    </div>
  )
}
