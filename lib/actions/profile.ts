"use server"

import { revalidatePath } from "next/cache"
import { put } from "@vercel/blob"
import { db } from "@/lib/db"
import { requireAdmin } from "@/lib/auth"

async function uploadPhotoIfPresent(formData: FormData, existing?: string) {
  const file = formData.get("photo")
  if (file instanceof File && file.size > 0) {
    const blob = await put(`profile/${Date.now()}-${file.name}`, file, {
      access: "public",
      addRandomSuffix: true,
    })
    return blob.url
  }
  return existing ?? "/profile.jpg"
}

export async function updateProfileAction(
  _prevState: { error?: string; success?: boolean } | undefined,
  formData: FormData
) {
  await requireAdmin()

  const existing = await db.profile.findFirst()
  const photo = await uploadPhotoIfPresent(formData, existing?.photo)

  const data = {
    name: String(formData.get("name") ?? ""),
    title: String(formData.get("title") ?? ""),
    subtitle: String(formData.get("subtitle") ?? ""),
    description: String(formData.get("description") ?? ""),
    location: String(formData.get("location") ?? ""),
    available: formData.get("available") === "on",
    github: String(formData.get("github") ?? ""),
    linkedin: String(formData.get("linkedin") ?? ""),
    twitter: String(formData.get("twitter") ?? ""),
    instagram: String(formData.get("instagram") ?? ""),
    email: String(formData.get("email") ?? ""),
    footerNote: String(formData.get("footerNote") ?? ""),
    photo,
  }

  if (!data.name || !data.title) {
    return { error: "Nama dan jabatan wajib diisi." }
  }

  if (existing) {
    await db.profile.update({ where: { id: existing.id }, data })
  } else {
    await db.profile.create({ data })
  }

  revalidatePath("/")
  revalidatePath("/admin/profile")
  return { success: true }
}
