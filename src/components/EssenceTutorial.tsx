import { Suspense, type ReactNode } from "react"
import type { Chapter } from "@/lib/content"
import { AppSidebar } from "./panels/Sidebar"
import { SiteHeader } from "./panels/Site-Header"
import { SidebarProvider } from "./ui/sidebar"
import { LessonPanel } from "./views/Lesson"

type TutorialProps = {
  chapters: Chapter[]
  children?: ReactNode
}

export function EssenceTutorial({ chapters, children }: TutorialProps) {
  return (
    <SidebarProvider className="relative h-full min-h-0! overflow-hidden">
      <AppSidebar chapters={chapters} />
      <div className="flex min-w-0 flex-1 flex-col">
        <SiteHeader />
        <Suspense fallback="Loading lessons…">
          {children ?? <LessonPanel chapters={chapters} />}
        </Suspense>
      </div>
    </SidebarProvider>
  )
}
