import { db } from "@/lib/db"
import { ProjectForm } from "./project-form"
import Image from "next/image"

export default async function AdminProyekPage() {
  const projects = await db.project.findMany({ orderBy: { order: "asc" } })

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">Proyek</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Kelola daftar pengalaman proyek beserta nilai dan status.
      </p>

      <div className="mt-8 space-y-4">
        {projects.map((project) => (
          <details
            key={project.id}
            className="rounded-lg border border-border bg-card/40 p-4"
          >
            <summary className="flex cursor-pointer items-center gap-3">
              {project.image && (
                <Image
                  src={project.image}
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0 rounded-md object-cover"
                />
              )}
              <div className="min-w-0">
                <p className="truncate font-medium text-foreground">{project.packageName}</p>
                <p className="truncate text-sm text-muted-foreground">{project.company}</p>
              </div>
            </summary>
            <div className="mt-4 border-t border-border pt-4">
              <ProjectForm project={project} />
            </div>
          </details>
        ))}
      </div>

      <div className="mt-10 rounded-lg border border-dashed border-border p-4">
        <h2 className="mb-3 text-sm font-semibold text-foreground">Tambah Proyek Baru</h2>
        <ProjectForm order={projects.length} />
      </div>
    </div>
  )
}
