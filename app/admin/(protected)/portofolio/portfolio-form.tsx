"use client"

import { useActionState, useEffect } from "react"
import { toast } from "sonner"
import Image from "next/image"
import { upsertPortfolioAction, deletePortfolioAction } from "@/lib/actions/portfolio"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import type { Portfolio } from "@/lib/generated/prisma/client"

export function PortfolioForm({
  item,
  order = 0,
}: {
  item?: Portfolio
  order?: number
}) {
  const [state, formAction, pending] = useActionState(upsertPortfolioAction, undefined)

  useEffect(() => {
    if (state?.success) toast.success("Item portofolio berhasil disimpan.")
    if (state?.error) toast.error(state.error)
  }, [state])

  return (
    <form action={formAction} className="space-y-4">
      {item && <input type="hidden" name="id" value={item.id} />}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Judul</Label>
          <Input name="title" defaultValue={item?.title} required />
        </div>
        <div className="space-y-1.5">
          <Label>Kategori</Label>
          <Input name="category" defaultValue={item?.category} placeholder="Konferensi" required />
        </div>
        <div className="space-y-1.5">
          <Label>Tahun</Label>
          <Input name="year" defaultValue={item?.year} />
        </div>
        <div className="space-y-1.5">
          <Label>Lokasi</Label>
          <Input name="location" defaultValue={item?.location} />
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
        <Label>Gambar</Label>
        {item?.image && (
          <Image
            src={item.image}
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
        {item && (
          <Button type="submit" formAction={deletePortfolioAction} variant="outline">
            Hapus Item
          </Button>
        )}
      </div>
    </form>
  )
}
