"use server"

import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { setSession, clearSession } from "@/lib/auth"

export async function loginAction(
  _prevState: { error?: string } | undefined,
  formData: FormData
): Promise<{ error?: string }> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const password = String(formData.get("password") ?? "")

  if (!email || !password) {
    return { error: "Email dan password wajib diisi." }
  }

  const user = await db.user.findUnique({ where: { email } })
  if (!user) {
    return { error: "Email atau password salah." }
  }

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) {
    return { error: "Email atau password salah." }
  }

  await setSession({ id: user.id, email: user.email })
  redirect("/admin")
}

export async function logoutAction() {
  await clearSession()
  redirect("/admin/login")
}
