"use server"

import { revalidatePath } from "next/cache"
import { db } from "@/lib/db"
import { requireAdmin } from "@/lib/auth"

export async function updateTentangAction(
  _prevState: { error?: string; success?: boolean } | undefined,
  formData: FormData
) {
  await requireAdmin()

  const raw = String(formData.get("paragraphs") ?? "")
  const paragraphs = raw
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)

  if (paragraphs.length === 0) {
    return { error: "Isi minimal satu paragraf." }
  }

  const content = JSON.stringify(paragraphs)
  const existing = await db.tentang.findFirst()
  if (existing) {
    await db.tentang.update({ where: { id: existing.id }, data: { content } })
  } else {
    await db.tentang.create({ data: { content } })
  }

  revalidatePath("/")
  revalidatePath("/admin/tentang")
  return { success: true }
}
