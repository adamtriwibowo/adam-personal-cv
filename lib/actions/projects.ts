"use server"

import { revalidatePath } from "next/cache"
import { put } from "@vercel/blob"
import { db } from "@/lib/db"
import { requireAdmin } from "@/lib/auth"

function refresh() {
  revalidatePath("/")
  revalidatePath("/admin/proyek")
}

async function uploadImageIfPresent(formData: FormData, existing?: string) {
  const file = formData.get("image")
  if (file instanceof File && file.size > 0) {
    const blob = await put(`projects/${Date.now()}-${file.name}`, file, {
      access: "public",
      addRandomSuffix: true,
    })
    return blob.url
  }
  return existing ?? ""
}

export async function upsertProjectAction(
  _prevState: { error?: string; success?: boolean } | undefined,
  formData: FormData
) {
  await requireAdmin()

  const id = String(formData.get("id") ?? "")
  const company = String(formData.get("company") ?? "")
  const packageName = String(formData.get("packageName") ?? "")
  const value = Number(formData.get("value") ?? 0)
  const description = String(formData.get("description") ?? "")
  const status = String(formData.get("status") ?? "Berjalan")
  const year = String(formData.get("year") ?? "")
  const role = String(formData.get("role") ?? "")
  const order = Number(formData.get("order") ?? 0)

  if (!company || !packageName) {
    return { error: "Nama perusahaan dan paket wajib diisi." }
  }

  const existing = id ? await db.project.findUnique({ where: { id } }) : null
  const image = await uploadImageIfPresent(formData, existing?.image)

  const data = { company, packageName, value, description, status, year, role, image, order }

  if (id) {
    await db.project.update({ where: { id }, data })
  } else {
    await db.project.create({ data })
  }

  refresh()
  return { success: true }
}

export async function deleteProjectAction(formData: FormData) {
  await requireAdmin()
  const id = String(formData.get("id") ?? "")
  if (!id) return
  await db.project.delete({ where: { id } })
  refresh()
}
