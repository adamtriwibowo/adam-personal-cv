"use client"

import { useActionState, useEffect } from "react"
import { toast } from "sonner"
import Image from "next/image"
import { upsertProjectAction, deleteProjectAction } from "@/lib/actions/projects"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import type { Project } from "@/lib/generated/prisma/client"

const STATUSES = ["Selesai", "Berjalan", "Tahap Perencanaan"]

export function ProjectForm({
  project,
  order = 0,
}: {
  project?: Project
  order?: number
}) {
  const [state, formAction, pending] = useActionState(upsertProjectAction, undefined)

  useEffect(() => {
    if (state?.success) toast.success("Proyek berhasil disimpan.")
    if (state?.error) toast.error(state.error)
  }, [state])

  return (
    <form action={formAction} className="space-y-4">
      {project && <input type="hidden" name="id" value={project.id} />}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Perusahaan</Label>
          <Input name="company" defaultValue={project?.company} required />
        </div>
        <div className="space-y-1.5">
          <Label>Nama Paket</Label>
          <Input name="packageName" defaultValue={project?.packageName} required />
        </div>
        <div className="space-y-1.5">
          <Label>Nilai Proyek (Rp)</Label>
          <Input name="value" type="number" defaultValue={project?.value} />
        </div>
        <div className="space-y-1.5">
          <Label>Status</Label>
          <select
            name="status"
            defaultValue={project?.status ?? "Berjalan"}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label>Tahun</Label>
          <Input name="year" defaultValue={project?.year} />
        </div>
        <div className="space-y-1.5">
          <Label>Peran</Label>
          <Input name="role" defaultValue={project?.role} />
        </div>
        <div className="space-y-1.5">
          <Label>Urutan</Label>
          <Input name="order" type="number" defaultValue={project?.order ?? order} className="w-24" />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>Deskripsi</Label>
        <Textarea name="description" rows={3} defaultValue={project?.description} />
      </div>

      <div className="space-y-1.5">
        <Label>Gambar</Label>
        {project?.image && (
          <Image
            src={project.image}
            alt=""
            width={80}
            height={80}
            className="mb-2 h-20 w-20 rounded-md object-cover"
          />
        )}
        <Input name="image" type="file" accept="image/*" />
      </div>

      <div className="flex gap-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Menyimpan..." : "Simpan"}
        </Button>
        {project && (
          <Button type="submit" formAction={deleteProjectAction} variant="outline">
            Hapus Proyek
          </Button>
        )}
      </div>
    </form>
  )
}
