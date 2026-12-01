"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { ChevronRight } from "lucide-react"
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
} from "@/components/ui/sidebar"

type ChapterItem = {
    slug: string
    title: string
    lessons: { slug: string; title: string }[]
}

export function ChapterMenu({ chapters }: { chapters: ChapterItem[] }) {
    // NEW: which chapter/lesson is open (same fallback as LessonPanel)
    const params = useSearchParams()
    const activeChapter = params.get("chapter") ?? chapters[0]?.slug
    const activeLesson =
        params.get("lesson") ??
        chapters.find((c) => c.slug === activeChapter)?.lessons[0]?.slug

    // NEW: track which chapters are expanded
    const [open, setOpen] = useState<Set<string>>(
        () => new Set(activeChapter ? [activeChapter] : [])
    )

    // NEW: when you move to another chapter (e.g. via search), expand it
    useEffect(() => {
        if (!activeChapter) return
        setOpen((prev) =>
            prev.has(activeChapter) ? prev : new Set(prev).add(activeChapter)
        )
    }, [activeChapter])

    return (
        <>
            {chapters.map((c) => (
                <Collapsible
                    key={c.slug}
                    open={open.has(c.slug)}
                    onOpenChange={(isOpen) =>
                        setOpen((prev) => {
                            const next = new Set(prev)
                            if (isOpen) next.add(c.slug)
                            else next.delete(c.slug)
                            return next
                        })
                    }
                >
                    <SidebarMenuItem>
                        <CollapsibleTrigger render={<SidebarMenuButton />}>
                            <span className="whitespace-normal break-words">{c.title}</span>
                            <ChevronRight className="ml-auto shrink-0 transition-transform group-data-[panel-open]/menu-button:rotate-90" />
                        </CollapsibleTrigger>

                        <CollapsibleContent>
                            <SidebarMenuSub>
                                {c.lessons.map((l) => (
                                    <SidebarMenuSubItem key={l.slug}>
                                        <SidebarMenuSubButton
                                            isActive={c.slug === activeChapter && l.slug === activeLesson}
                                            render={<Link href={`/?chapter=${c.slug}&lesson=${l.slug}`} />}
                                        >
                                            <span>{l.title}</span>
                                        </SidebarMenuSubButton>
                                    </SidebarMenuSubItem>
                                ))}
                            </SidebarMenuSub>
                        </CollapsibleContent>
                    </SidebarMenuItem>
                </Collapsible>
            ))}
        </>
    )
}