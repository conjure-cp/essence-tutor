"use client";

import {Dispatch, Fragment, ReactNode, SetStateAction, useState} from "react";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "../ui/resizable";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Runner } from "@/lib/runners/abstract";
import { AASRunner } from "@/lib/runners/aas";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectGroup } from "../ui/select";
import { ButtonGroup } from "@/components/ui/button-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { PlayIcon, LoaderCircleIcon } from "lucide-react";
import ReactCodeMirror from "@uiw/react-codemirror";
import { Model } from "@/lib/model";
import {WASMRunner} from "@/lib/runners/wasm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {useTheme} from "next-themes";
import {CopyButton} from "@/components/ui/copy-button";
import {CopyAcrossButton} from "@/components/ui/copy-across";

interface WrapperProps {
  title: ReactNode,
  actions?: ReactNode[],
  children: ReactNode,
}

const Wrapper = ({ title, children, actions }: WrapperProps) => {
  return (
    <div className="flex w-full h-full">
      <Card className="flex flex-col grow m-2 gap-2 py-2 bg-secondary min-h-0">
        <CardHeader className="flex items-center justify-between shrink-0 px-3 py-0">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          {actions && actions.length > 0 && (
              <CardAction className="flex items-center gap-2">
                {actions.map((action, i) => (
                    <Fragment key={i}>{action}</Fragment>
                ))}
              </CardAction>
          )}
        </CardHeader>
        <CardContent className="flex-1 min-h-0 rounded-xl overflow-y-scroll px-3">{children}</CardContent>
      </Card>
    </div>
  );
}


interface CodePanelProps {
  className?: string;
  theme?: "light" | "dark" | "none";
  state?: string,
  setState: Dispatch<SetStateAction<string>>
}

const EditorPanel = ({ className = "border-1 h-full overflow-hidden rounded-xl", theme, state, setState }: CodePanelProps) => {
  return (
    <ReactCodeMirror className={className} height="100%" basicSetup={{lineNumbers: true}} theme={theme ?? "none"} value={state} onChange={setState} />
  );
};

const OutputPanel = ({ className =  "border-1 h-full overflow-hidden rounded-xl", theme, state, setState }: CodePanelProps) => {
  return (
    <ReactCodeMirror className={className} height="100%" basicSetup={{highlightActiveLine: false, highlightActiveLineGutter: false}} theme={theme ?? "none"} value={state} editable={false} />
  );
}

export const ExamplesPanel = ({ className =  "border-1 h-full overflow-hidden rounded-xl", theme, state, setState }: CodePanelProps ) => {
  return (
      <Wrapper title="Example" actions={[<CopyButton content={state} />, <CopyAcrossButton state={state ?? ""} setState={setState} />]}>
        <ReactCodeMirror className={className} height="100%" basicSetup={{highlightActiveLine: false, highlightActiveLineGutter: false}} theme={theme ?? "none"} value={state} editable={false} />
      </Wrapper>
  );
}

interface RunnerPanelProps {
  editorState: string,
  setEditorState: Dispatch<SetStateAction<string>>,
  initialConsoleContent?: string
}

export const RunnerPanel = ({ editorState, setEditorState, initialConsoleContent }: RunnerPanelProps) => {
  const [runnerType, setRunnerType] = useState("oxide");
  const [paramsState, setParamsState] = useState<string>("");
  const [outputState, setOutputState] = useState(initialConsoleContent ?? "");
  const [running, setRunning] = useState(false);

  const RUNNER_TYPES = [
    { label: "Local", value: "oxide" },
    { label: "Remote", value: "aas" }
  ];

  const solve = async () => {
    if (running) return;
    setRunning(true);
    setOutputState(""); // clear the old result so the spinner isn't sitting over it

    try {
      if (Runner.getInstance() == undefined) {
        updateRunner(runnerType);
      }

      let model: Model = new Model(editorState || "", new Map<string, string>());
      let runner: Runner = Runner.getInstance()!;

      await runner.solve(model, "minion");
      console.log(model);
      console.log(model.getError());
      setOutputState(JSON.stringify(model.getSolutions()) || model.getError() || "Error: No solutions found");
    } catch (e) {
      setOutputState(`Error: ${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setRunning(false);
    }
  }

  const updateRunner = (type: string) => {
    switch (type) {
      case "aas":
        setRunnerType("aas");
        Runner.setInstance(new AASRunner());
        break;
      case "oxide":
        Runner.setInstance(new WASMRunner());
        setRunnerType("oxide");
        break;
      default:
        throw new Error("invalid runner type");
    }
  }

  const SolveAction = () => {
    return (
      <ButtonGroup>
        <Select
          items={RUNNER_TYPES}
          value={runnerType}
          onValueChange={(value: string | null) => updateRunner(value as string)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {RUNNER_TYPES.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        <Tooltip>
          <TooltipTrigger render={
            <Button aria-label="Run" variant="outline" onClick={solve} disabled={running}>
              <PlayIcon color="green" /> 
            </Button>
          } />
          <TooltipContent>
            <p>Run Model</p>
          </TooltipContent>
        </Tooltip>
      </ButtonGroup>
    );
  }

  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "dark" ? "dark" : "light";

  return (
    <ResizablePanelGroup orientation="vertical">
      
      <ResizablePanel defaultSize="75%">
      <Tabs defaultValue="model" className="h-full w-full gap-0">
        <Wrapper
          title={
            <TabsList variant="line">
              <TabsTrigger value="model" className="text-sm">Model</TabsTrigger>
              <TabsTrigger value="parameters" className="text-sm">Parameters</TabsTrigger>
            </TabsList>
          }
          actions={[<CopyButton content={editorState} />, <SolveAction />]} >
          
          <TabsContent value="model" className="h-full">
            <EditorPanel theme={theme} state={editorState} setState={setEditorState} />
          </TabsContent>
          
          <TabsContent value="parameters" className="h-full">
            <EditorPanel theme={theme} state={paramsState} setState={setParamsState} />
          </TabsContent>
        </Wrapper>
      </Tabs>
    </ResizablePanel>
    
      <ResizableHandle withHandle />
      
      <ResizablePanel defaultSize="25%">
        <Wrapper title="Output">
          <div className="relative h-full">
            <OutputPanel theme={theme} state={outputState} setState={setOutputState} />

            {running && (
              <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-secondary/70">
                <LoaderCircleIcon className="size-6 animate-spin" aria-label="Solving" />
              </div>
            )}
          </div>
        </Wrapper>
      </ResizablePanel>
    
    </ResizablePanelGroup>
  );
};
