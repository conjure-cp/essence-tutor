import { useEffect } from "react"

// calls `callback` on Ctrl/Cmd + key
export function useShortcut(key: string, callback: () => void) {
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === key && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                callback()
            }
        }
        document.addEventListener("keydown", onKey)
        return () => document.removeEventListener("keydown", onKey)
    }, [key, callback])
}