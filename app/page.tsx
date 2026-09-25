import { HomeClient } from "@/components/home-client"
import { getHomeData } from "@/lib/queries"

export const revalidate = 0

export default async function Page() {
  const data = await getHomeData()
  return <HomeClient data={data} />
}
