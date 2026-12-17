"use client"

import { useState, type Dispatch, type SetStateAction } from "react"
import { RunnerPanel } from "./panels/Runner"

type PlaygroundProps =
  | { initialModel?: string }
  | { initialModel?: never; model: string; setModel: Dispatch<SetStateAction<string>> }

// A lesson controls the editor so examples can be copied into it.
// A standalone playground owns its model and needs no parent state.
export function EssencePlayground(props: PlaygroundProps) {
  const [model, setModel] = useState(props.initialModel ?? "")
  const editor = "model" in props ? props : { model, setModel }

  return <RunnerPanel editorState={editor.model} setEditorState={editor.setModel} />
}
