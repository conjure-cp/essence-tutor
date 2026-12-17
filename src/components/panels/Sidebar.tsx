import {
  Sidebar,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenuItem,
  SidebarMenu,
  SidebarMenuButton,
  SidebarGroupContent
} from "@/components/ui/sidebar"

import Link from "next/link"
import { getChapters } from "@/lib/content"
import { ChapterMenu } from "./Chapter-Menu"
import { ChapterSearch } from "./Chapter-Search"

import { Suspense } from "react"

export async function AppSidebar() {
    const chapters = await getChapters();

    const searchEntries = chapters.flatMap((c) => c.lessons.map((l) => ({
        chapterSlug: c.slug,
        chapterTitle: c.title,
        lessonSlug: l.slug,
        lessonTitle: l.title,
        content: l.value,
    })))
    
    return (
        <Sidebar variant="floating">
            <SidebarHeader>
                <span className="text-lg font-bold">Essence Tutor</span>
                 <ChapterSearch entries={searchEntries} />
            </SidebarHeader>

            <SidebarGroup className="overflow-x-hidden">
                <SidebarGroupContent> 
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton render={ 
                                <Link href="/" />}>
                                    Home
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <Suspense fallback={null}>
                            <ChapterMenu chapters={chapters} />
                        </Suspense>
                    </SidebarMenu>
                </SidebarGroupContent>
            </SidebarGroup>

            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton render={<Link href={"/help"} />} >
                        Help
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    )
}
