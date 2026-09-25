import { db } from "@/lib/db"
import { ProfileForm } from "./profile-form"

export default async function AdminProfilePage() {
  const profile = await db.profile.findFirst()

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">Profil</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Data ini tampil di sidebar kiri halaman portofolio.
      </p>

      <div className="mt-8">
        <ProfileForm profile={profile} />
      </div>
    </div>
  )
}
