"use client"

import { useActionState, useEffect } from "react"
import { toast } from "sonner"
import Image from "next/image"
import { updateProfileAction } from "@/lib/actions/profile"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import type { Profile } from "@/lib/generated/prisma/client"

export function ProfileForm({ profile }: { profile: Profile | null }) {
  const [state, formAction, pending] = useActionState(updateProfileAction, undefined)

  useEffect(() => {
    if (state?.success) toast.success("Profil berhasil disimpan.")
    if (state?.error) toast.error(state.error)
  }, [state])

  return (
    <form action={formAction} className="space-y-6">
      <div className="space-y-1.5">
        <Label htmlFor="photo">Foto Profil</Label>
        <div className="flex items-center gap-4">
          <Image
            src={profile?.photo || "/profile.jpg"}
            alt="Foto profil saat ini"
            width={64}
            height={64}
            className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-primary/30"
          />
          <Input id="photo" name="photo" type="file" accept="image/*" className="max-w-xs" />
        </div>
        <p className="text-xs text-muted-foreground">
          Rasio persegi (1:1) paling pas. Kosongkan kalau tidak ingin mengganti foto.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Nama Lengkap</Label>
          <Input id="name" name="name" defaultValue={profile?.name} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="title">Jabatan</Label>
          <Input id="title" name="title" defaultValue={profile?.title} required />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="subtitle">Status / Subtitle</Label>
        <Input id="subtitle" name="subtitle" defaultValue={profile?.subtitle} placeholder="Tersedia untuk proyek digitalisasi" />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="description">Deskripsi Singkat</Label>
        <Textarea id="description" name="description" rows={3} defaultValue={profile?.description} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="location">Lokasi</Label>
        <Input id="location" name="location" defaultValue={profile?.location} placeholder="Banda Aceh, Indonesia" />
      </div>

      <div className="flex items-center gap-3">
        <Switch id="available" name="available" defaultChecked={profile?.available ?? true} />
        <Label htmlFor="available">Tersedia untuk proyek</Label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" defaultValue={profile?.email} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="github">GitHub URL</Label>
          <Input id="github" name="github" defaultValue={profile?.github} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="linkedin">LinkedIn URL</Label>
          <Input id="linkedin" name="linkedin" defaultValue={profile?.linkedin} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="twitter">Twitter/X URL</Label>
          <Input id="twitter" name="twitter" defaultValue={profile?.twitter} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="instagram">Instagram URL</Label>
          <Input id="instagram" name="instagram" defaultValue={profile?.instagram} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="footerNote">Catatan Footer</Label>
        <Textarea
          id="footerNote"
          name="footerNote"
          rows={3}
          defaultValue={profile?.footerNote}
          className="font-mono text-xs"
          placeholder='Dirancang dengan <span class="text-primary">Next.js</span> &amp; ...'
        />
        <p className="text-xs text-muted-foreground">
          Tampil di footer paling bawah halaman. Boleh menyisipkan HTML sederhana, misalnya{" "}
          <code className="rounded bg-muted px-1">{'<span class="text-primary">teks</span>'}</code>.
        </p>
      </div>

      <Button type="submit" disabled={pending}>
        {pending ? "Menyimpan..." : "Simpan Perubahan"}
      </Button>
    </form>
  )
}
