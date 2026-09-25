"use server"

import { revalidatePath } from "next/cache"
import { db } from "@/lib/db"
import { requireAdmin } from "@/lib/auth"

function refresh() {
  revalidatePath("/")
  revalidatePath("/admin/keahlian")
}

export async function upsertSkillGroupAction(formData: FormData) {
  await requireAdmin()
  const id = String(formData.get("id") ?? "")
  const label = String(formData.get("label") ?? "")
  const order = Number(formData.get("order") ?? 0)
  if (!label) return

  if (id) {
    await db.skillGroup.update({ where: { id }, data: { label, order } })
  } else {
    await db.skillGroup.create({ data: { label, order } })
  }
  refresh()
}

export async function deleteSkillGroupAction(formData: FormData) {
  await requireAdmin()
  const id = String(formData.get("id") ?? "")
  if (!id) return
  await db.skillGroup.delete({ where: { id } })
  refresh()
}

export async function addSkillAction(formData: FormData) {
  await requireAdmin()
  const groupId = String(formData.get("groupId") ?? "")
  const name = String(formData.get("name") ?? "")
  const order = Number(formData.get("order") ?? 0)
  if (!groupId || !name) return
  await db.skill.create({ data: { groupId, name, order } })
  refresh()
}

export async function deleteSkillAction(formData: FormData) {
  await requireAdmin()
  const id = String(formData.get("id") ?? "")
  if (!id) return
  await db.skill.delete({ where: { id } })
  refresh()
}
