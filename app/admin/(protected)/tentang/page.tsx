import { db } from "@/lib/db"
import { TentangForm } from "./tentang-form"

export default async function AdminTentangPage() {
  const tentang = await db.tentang.findFirst()
  const paragraphs: string[] = tentang ? JSON.parse(tentang.content) : []

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">Tentang</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Pisahkan tiap paragraf dengan baris kosong. Boleh menyisipkan HTML sederhana,
        misalnya <code className="rounded bg-muted px-1">{'<span class="font-medium text-foreground">teks</span>'}</code> untuk menebalkan kata.
      </p>

      <div className="mt-8">
        <TentangForm initialText={paragraphs.join("\n\n")} />
      </div>
    </div>
  )
}
