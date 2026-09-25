"use server"

import { revalidatePath } from "next/cache"
import { db } from "@/lib/db"
import { requireAdmin } from "@/lib/auth"

function refresh() {
  revalidatePath("/")
  revalidatePath("/admin/biodata")
}

export async function upsertBiodataAction(formData: FormData) {
  await requireAdmin()

  const id = String(formData.get("id") ?? "")
  const label = String(formData.get("label") ?? "")
  const value = String(formData.get("value") ?? "")
  const icon = String(formData.get("icon") ?? "User")
  const order = Number(formData.get("order") ?? 0)

  if (!label || !value) return

  if (id) {
    await db.biodata.update({ where: { id }, data: { label, value, icon, order } })
  } else {
    await db.biodata.create({ data: { label, value, icon, order } })
  }

  refresh()
}

export async function deleteBiodataAction(formData: FormData) {
  await requireAdmin()
  const id = String(formData.get("id") ?? "")
  if (!id) return
  await db.biodata.delete({ where: { id } })
  refresh()
}
