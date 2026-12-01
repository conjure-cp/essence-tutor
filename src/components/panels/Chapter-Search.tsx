"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { SearchIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    Command,
    CommandDialog,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"

export type SearchEntry = {
    chapterSlug: string
    chapterTitle: string
    lessonSlug: string
    lessonTitle: string
    content: string
}

type Result = SearchEntry & { snippet: string | null }

const MAX_RESULTS = 10

// about 80 characters of text around the first match in the content
function makeSnippet(content: string, q: string): string | null {
    const i = content.toLowerCase().indexOf(q)
    if (i === -1) return null
    const start = Math.max(0, i - 30)
    const end = Math.min(content.length, i + q.length + 50)
    const text = content.slice(start, end).replace(/\s+/g, " ").trim()
    return (start > 0 ? "…" : "") + text + (end < content.length ? "…" : "")
}

function Highlight({ text, query }: { text: string; query: string }) {
    const i = text.toLowerCase().indexOf(query)
    if (i === -1) return <>{text}</>
    return (
        <>
            {text.slice(0, i)}
            <mark className="rounded-sm bg-yellow-300/40 text-inherit">
                {text.slice(i, i + query.length)}
            </mark>
            {text.slice(i + query.length)}
        </>
    )
}

export function ChapterSearch({ entries }: { entries: SearchEntry[] }) {
    const router = useRouter()
    const [open, setOpen] = useState(false)
    const [query, setQuery] = useState("")
    const q = query.trim().toLowerCase()

    // Ctrl/Cmd + K opens and closes the dialog
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                setOpen((o) => !o)
            }
        }
        document.addEventListener("keydown", onKey)
        return () => document.removeEventListener("keydown", onKey)
    }, [])

    const results = useMemo<Result[]>(() => {
        if (!q) return []
        return entries
            .filter(
                (e) =>
                    e.lessonTitle.toLowerCase().includes(q) ||
                    e.chapterTitle.toLowerCase().includes(q) ||
                    e.content.toLowerCase().includes(q)
            )
            .map((e) => ({ ...e, snippet: makeSnippet(e.content, q) }))
            // title matches first, then content
            .sort(
                (a, b) =>
                    Number(b.lessonTitle.toLowerCase().includes(q)) -
                    Number(a.lessonTitle.toLowerCase().includes(q))
            )
            .slice(0, MAX_RESULTS)
    }, [entries, q])

    const go = (r: Result) => {
        setOpen(false)
        setQuery("")
        router.push(`/?chapter=${r.chapterSlug}&lesson=${r.lessonSlug}`)
    }

    return (
        <>
            <Button
                variant="outline"
                className="w-full justify-start gap-2"
                onClick={() => setOpen(true)}
                aria-label="Open search"
            >
                <SearchIcon />
                <span>Search lessons!</span>
            </Button>

            <CommandDialog
                open={open}
                onOpenChange={setOpen}
                title="Search lessons"
                description="Search lesson titles and content"
            >
                <Command shouldFilter={false}>
                    <CommandInput
                        placeholder="Search titles and content..."
                        value={query}
                        onValueChange={setQuery}
                    />
                    <CommandList>
                        {q && results.length === 0 && (
                            <p className="py-6 text-center text-sm">No results found.</p>
                        )}

                        {results.length > 0 && (
                            <CommandGroup heading="Lessons">
                                {results.map((r) => (
                                    <CommandItem
                                        key={`${r.chapterSlug}/${r.lessonSlug}`}
                                        value={`${r.chapterSlug}/${r.lessonSlug}`}
                                        onSelect={() => go(r)}
                                        className="flex-col items-start gap-0.5"
                                    >
                                        <span className="font-medium">
                                            <Highlight text={r.lessonTitle} query={q} />
                                        </span>
                                        <span className="text-xs text-muted-foreground">
                                            {r.chapterTitle}
                                        </span>
                                        {r.snippet && (
                                            <span className="text-xs text-muted-foreground">
                                                <Highlight text={r.snippet} query={q} />
                                            </span>
                                        )}
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        )}
                    </CommandList>
                </Command>
            </CommandDialog>
        </>
    )
}