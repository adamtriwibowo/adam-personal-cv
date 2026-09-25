import { db } from "./db"

export async function getHomeData() {
  const [
    profile,
    tentang,
    biodata,
    skillGroups,
    projects,
    portfolio,
    pendidikan,
    organisasi,
  ] = await Promise.all([
    db.profile.findFirst(),
    db.tentang.findFirst(),
    db.biodata.findMany({ orderBy: { order: "asc" } }),
    db.skillGroup.findMany({
      orderBy: { order: "asc" },
      include: { items: { orderBy: { order: "asc" } } },
    }),
    db.project.findMany({ orderBy: { order: "asc" } }),
    db.portfolio.findMany({ orderBy: { order: "asc" } }),
    db.timeline.findMany({
      where: { category: "pendidikan" },
      orderBy: { order: "asc" },
    }),
    db.timeline.findMany({
      where: { category: "organisasi" },
      orderBy: { order: "asc" },
    }),
  ])

  return {
    profile,
    tentang,
    biodata,
    skillGroups,
    projects,
    portfolio,
    pendidikan,
    organisasi,
  }
}

export type HomeData = Awaited<ReturnType<typeof getHomeData>>
