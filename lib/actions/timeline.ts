"use server"

import { revalidatePath } from "next/cache"
import { db } from "@/lib/db"
import { requireAdmin } from "@/lib/auth"

function refresh(category: string) {
  revalidatePath("/")
  revalidatePath(`/admin/${category}`)
}

export async function upsertTimelineAction(
  _prevState: { error?: string; success?: boolean } | undefined,
  formData: FormData
) {
  await requireAdmin()

  const id = String(formData.get("id") ?? "")
  const category = String(formData.get("category") ?? "pendidikan")
  const period = String(formData.get("period") ?? "")
  const title = String(formData.get("title") ?? "")
  const org = String(formData.get("org") ?? "")
  const description = String(formData.get("description") ?? "")
  const tagsRaw = String(formData.get("tags") ?? "")
  const order = Number(formData.get("order") ?? 0)

  if (!period || !title || !org) {
    return { error: "Periode, judul, dan organisasi wajib diisi." }
  }

  const tags = JSON.stringify(
    tagsRaw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
  )

  const data = { category, period, title, org, description, tags, order }

  if (id) {
    await db.timeline.update({ where: { id }, data })
  } else {
    await db.timeline.create({ data })
  }

  refresh(category)
  return { success: true }
}

export async function deleteTimelineAction(formData: FormData) {
  await requireAdmin()
  const id = String(formData.get("id") ?? "")
  const category = String(formData.get("category") ?? "pendidikan")
  if (!id) return
  await db.timeline.delete({ where: { id } })
  refresh(category)
}
