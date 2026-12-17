import {LessonPanel} from "@/components/views/Lesson"
import {getChapters} from "@/lib/content";
import { Suspense } from "react";
import Homepage from "@/components/home/Homepage";
import DisplayForHomepage from "@/components/home/DisplayForHomepage";

export default async function Home() {
  const chapters = await getChapters();
  
  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <Suspense fallback="loading...">
        <DisplayForHomepage>
          <Homepage></Homepage>
        </DisplayForHomepage>
        <LessonPanel chapters={chapters} />
      </Suspense>
    </main>
  )
}

