import { EssenceTutorial } from "@/components/EssenceTutorial"
import { getChapters } from "@/lib/content"

export default async function Home() {
  return <EssenceTutorial chapters={await getChapters()} />
}
