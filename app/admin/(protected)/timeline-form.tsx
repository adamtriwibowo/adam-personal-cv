"use client"

import { useActionState, useEffect } from "react"
import { toast } from "sonner"
import { upsertTimelineAction, deleteTimelineAction } from "@/lib/actions/timeline"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import type { Timeline } from "@/lib/generated/prisma/client"

export function TimelineForm({
  category,
  item,
  order = 0,
}: {
  category: "pendidikan" | "organisasi"
  item?: Timeline
  order?: number
}) {
  const [state, formAction, pending] = useActionState(upsertTimelineAction, undefined)
  const tags: string[] = item ? JSON.parse(item.tags) : []

  useEffect(() => {
    if (state?.success) toast.success("Berhasil disimpan.")
    if (state?.error) toast.error(state.error)
  }, [state])

  return (
    <form action={formAction} className="space-y-4">
      {item && <input type="hidden" name="id" value={item.id} />}
      <input type="hidden" name="category" value={category} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Periode / Tahun</Label>
          <Input name="period" defaultValue={item?.period} placeholder="2021 — 2024" required />
        </div>
        <div className="space-y-1.5">
          <Label>Jabatan</Label>
          <Input name="title" defaultValue={item?.title} required />
        </div>
        <div className="space-y-1.5">
          <Label>Organisasi</Label>
          <Input name="org" defaultValue={item?.org} required />
        </div>
        <div className="space-y-1.5">
          <Label>Urutan</Label>
          <Input name="order" type="number" defaultValue={item?.order ?? order} className="w-24" />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>Deskripsi</Label>
        <Textarea name="description" rows={3} defaultValue={item?.description} />
      </div>

      <div className="space-y-1.5">
        <Label>Tags (pisahkan dengan koma)</Label>
        <Input name="tags" defaultValue={tags.join(", ")} placeholder="TypeScript, Next.js" />
      </div>

      <div className="flex gap-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Menyimpan..." : "Simpan"}
        </Button>
        {item && (
          <Button type="submit" formAction={deleteTimelineAction} variant="outline">
            Hapus
          </Button>
        )}
      </div>
    </form>
  )
}
