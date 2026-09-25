import { db } from "@/lib/db"
import {
  upsertSkillGroupAction,
  deleteSkillGroupAction,
  addSkillAction,
  deleteSkillAction,
} from "@/lib/actions/skills"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Trash2, X } from "lucide-react"

export default async function AdminKeahlianPage() {
  const groups = await db.skillGroup.findMany({
    orderBy: { order: "asc" },
    include: { items: { orderBy: { order: "asc" } } },
  })

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">Keahlian</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Kelola grup keahlian beserta skill di dalamnya.
      </p>

      <div className="mt-8 space-y-6">
        {groups.map((group) => (
          <div key={group.id} className="rounded-lg border border-border bg-card/40 p-4">
            <form
              action={upsertSkillGroupAction}
              className="flex flex-wrap items-end gap-3"
            >
              <input type="hidden" name="id" value={group.id} />
              <div className="space-y-1.5">
                <Label>Nama Grup</Label>
                <Input name="label" defaultValue={group.label} required />
              </div>
              <div className="space-y-1.5">
                <Label>Urutan</Label>
                <Input name="order" type="number" defaultValue={group.order} className="w-20" />
              </div>
              <Button type="submit" size="sm">
                Simpan
              </Button>
              <Button type="submit" formAction={deleteSkillGroupAction} size="sm" variant="outline">
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Hapus Grup
              </Button>
            </form>

            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <form
                  key={skill.id}
                  action={deleteSkillAction}
                  className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 pl-3 pr-1 py-1 font-mono text-xs text-primary"
                >
                  <input type="hidden" name="id" value={skill.id} />
                  {skill.name}
                  <button
                    type="submit"
                    aria-label={`Hapus ${skill.name}`}
                    className="rounded-full p-0.5 hover:bg-primary/20"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </form>
              ))}
            </div>

            <form action={addSkillAction} className="mt-3 flex items-end gap-2">
              <input type="hidden" name="groupId" value={group.id} />
              <input type="hidden" name="order" value={group.items.length} />
              <Input name="name" placeholder="Tambah skill baru" className="max-w-xs" required />
              <Button type="submit" size="sm" variant="outline">
                Tambah
              </Button>
            </form>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-lg border border-dashed border-border p-4">
        <h2 className="mb-3 text-sm font-semibold text-foreground">Tambah Grup Baru</h2>
        <form action={upsertSkillGroupAction} className="flex flex-wrap items-end gap-3">
          <div className="space-y-1.5">
            <Label>Nama Grup</Label>
            <Input name="label" placeholder="Frontend" required />
          </div>
          <div className="space-y-1.5">
            <Label>Urutan</Label>
            <Input name="order" type="number" defaultValue={groups.length} className="w-20" />
          </div>
          <Button type="submit" size="sm">
            Tambah
          </Button>
        </form>
      </div>
    </div>
  )
}
