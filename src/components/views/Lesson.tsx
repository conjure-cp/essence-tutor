"use client"

import Markdown from "react-markdown"
import remarkGfm from 'remark-gfm'
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from "@/components/ui/resizable"
import { Chapter } from '@/lib/content';
import {cn} from "cn";

export type LessonParams = Promise<{ chapter?: string; lesson?: string }>
import { useSearchParams } from 'next/navigation';
import { EssencePlayground } from "@/components/EssencePlayground"
import { ExamplesPanel } from '@/components/panels/Runner';
import {useTheme} from "next-themes";
import {Dispatch, isValidElement, ReactNode, SetStateAction, useState} from "react";
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface lessonPanelProps {
    className?: string,
    chapters: Chapter[]
}

type NavTarget = { chapter: string; lesson: string; title: string }

export const LessonPanel = ({ className, chapters }: lessonPanelProps) => {
    const params = useSearchParams();

    // setup the editor state (hooks must run before any early return)
    const [editorState, setEditorState] = useState('find x, y: bool such that x != y');

    const chapter = params.get("chapter");
    const lesson = params.get("lesson");

    const currentChapter =
        chapters.find((c) => c.slug === chapter) ?? chapters[0]
    const currentLesson =
        currentChapter?.lessons.find((l) => l.slug === lesson) ??
        currentChapter?.lessons[0]

    if (!currentLesson) return <p className="p-10">No lessons found.</p>

    const allLessons: NavTarget[] = chapters.flatMap((c) =>
        c.lessons.map((l) => ({ chapter: c.slug, lesson: l.slug, title: l.title }))
    )
    const index = allLessons.findIndex(
        (x) => x.chapter === currentChapter.slug && x.lesson === currentLesson.slug
    )
    const prev = index > 0 ? allLessons[index - 1] : undefined
    const next = index < allLessons.length - 1 ? allLessons[index + 1] : undefined

    return (
        <ResizablePanelGroup
            orientation="horizontal"
            className={cn(className, "w-full min-h-0 flex-1")}
        >
            <ResizablePanel defaultSize="50%">
                <div className="flex h-full w-full items-center justify-center p-2">
                    {/* key remounts the panel per lesson, so it scrolls back to the top */}
                    <MarkdownPanel
                        key={`${currentChapter.slug}/${currentLesson.slug}`}
                        value={currentLesson.value}
                        setEditorState={setEditorState}
                        prev={prev}
                        next={next}
                    />
                </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="50%">
                <EssencePlayground model={editorState} setModel={setEditorState} />
            </ResizablePanel>
        </ResizablePanelGroup>
    )
}

interface markdownProps {
    value: string;
    setEditorState: Dispatch<SetStateAction<string>>,
    prev?: NavTarget,
    next?: NavTarget,
}

const MarkdownPanel = ({ value, setEditorState, prev, next }: markdownProps) => {
    const { resolvedTheme } = useTheme();
    const theme = resolvedTheme === "dark" ? "dark" : "light";

    // Multi-line code blocks in markdown are converted to <pre><code class="language">...</code></pre>
    // Meanwhile, single-line code becomes <code></code>
    const getCode = (children: ReactNode) => {
        if (isValidElement<{ children?: ReactNode }>(children)) {
            const inner = children.props.children;
            return typeof inner === "string" ? inner : Array.isArray(inner) ? inner.join("") : "";
        }
        return "";
    }

    return (
        <div className="bg-secondary rounded-lg border w-full h-full overflow-y-scroll">
            <div className="prose dark:prose-invert max-w-none p-10 pb-6">
                <Markdown
                    components={{
                        pre(props) {
                            const {node, children, ...rest} = props
                            const code = getCode(children).replace(/\n$/, "");
                            return <ExamplesPanel theme={theme} state={code} setState={setEditorState} />
                        },
                        code(props) {
                            const {node, children, ...rest} = props
                            return <strong className="font-mono">{children}</strong>
                        },
                    }}
                    remarkPlugins={[remarkGfm]}
                >
                    {value}
                </Markdown>
            </div>

            {/* outside the prose div so markdown link styling doesn't touch the buttons */}
            <LessonNav prev={prev} next={next} />
        </div>
    )
}

const lessonHref = (t: NavTarget) => `/?chapter=${t.chapter}&lesson=${t.lesson}`

const LessonNav = ({ prev, next }: { prev?: NavTarget; next?: NavTarget }) => {
    return (
        <div className="mx-6 mb-6 grid grid-cols-2 gap-4 border-t pt-6">
            {prev ? (
                <Button
                    variant="outline"
                    className="min-w-0 max-w-full justify-self-start"
                    title={prev.title}
                    nativeButton={false}
                    render={<Link href={lessonHref(prev)} />}
                >
                    <ChevronLeft className="shrink-0" />
                    <span className="truncate">Previous: {prev.title}</span>
                </Button>
            ) : (
                <span />
            )}

            {next ? (
                <Button
                    className="min-w-0 max-w-full justify-self-end"
                    title={next.title}
                    nativeButton={false}
                    render={<Link href={lessonHref(next)} />}
                >
                    <span className="truncate">Next: {next.title}</span>
                    <ChevronRight className="shrink-0" />
                </Button>
            ) : (
                <span />
            )}
        </div>
    )
}