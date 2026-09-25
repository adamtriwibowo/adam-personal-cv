"use client"

import { useActionState, useEffect } from "react"
import { toast } from "sonner"
import { updateTentangAction } from "@/lib/actions/tentang"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export function TentangForm({ initialText }: { initialText: string }) {
  const [state, formAction, pending] = useActionState(updateTentangAction, undefined)

  useEffect(() => {
    if (state?.success) toast.success("Tentang berhasil disimpan.")
    if (state?.error) toast.error(state.error)
  }, [state])

  return (
    <form action={formAction} className="space-y-4">
      <Textarea
        name="paragraphs"
        rows={14}
        defaultValue={initialText}
        className="font-mono text-sm"
        required
      />
      <Button type="submit" disabled={pending}>
        {pending ? "Menyimpan..." : "Simpan Perubahan"}
      </Button>
    </form>
  )
}
