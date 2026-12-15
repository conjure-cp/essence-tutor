import { EssenceTutorial } from "@/components/EssenceTutorial"
import { getChapters } from "@/lib/content"

export default async function Help() {
  return (
    <EssenceTutorial chapters={await getChapters()}>
      <div className="p-6">
        <h1 className="text-2xl font-semibold">Help</h1>
        <p>Help content goes here.</p>
      </div>
    </EssenceTutorial>
  )
}
