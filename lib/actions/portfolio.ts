"use server"

import { revalidatePath } from "next/cache"
import { put } from "@vercel/blob"
import { db } from "@/lib/db"
import { requireAdmin } from "@/lib/auth"

function refresh() {
  revalidatePath("/")
  revalidatePath("/admin/portofolio")
}

async function uploadImageIfPresent(formData: FormData, existing?: string) {
  const file = formData.get("image")
  if (file instanceof File && file.size > 0) {
    const blob = await put(`portfolio/${Date.now()}-${file.name}`, file, {
      access: "public",
      addRandomSuffix: true,
    })
    return blob.url
  }
  return existing ?? ""
}

export async function upsertPortfolioAction(
  _prevState: { error?: string; success?: boolean } | undefined,
  formData: FormData
) {
  await requireAdmin()

  const id = String(formData.get("id") ?? "")
  const title = String(formData.get("title") ?? "")
  const description = String(formData.get("description") ?? "")
  const year = String(formData.get("year") ?? "")
  const location = String(formData.get("location") ?? "")
  const category = String(formData.get("category") ?? "")
  const order = Number(formData.get("order") ?? 0)

  if (!title || !category) {
    return { error: "Judul dan kategori wajib diisi." }
  }

  const existing = id ? await db.portfolio.findUnique({ where: { id } }) : null
  const image = await uploadImageIfPresent(formData, existing?.image)

  const data = { title, description, year, location, category, image, order }

  if (id) {
    await db.portfolio.update({ where: { id }, data })
  } else {
    await db.portfolio.create({ data })
  }

  refresh()
  return { success: true }
}

export async function deletePortfolioAction(formData: FormData) {
  await requireAdmin()
  const id = String(formData.get("id") ?? "")
  if (!id) return
  await db.portfolio.delete({ where: { id } })
  refresh()
}
