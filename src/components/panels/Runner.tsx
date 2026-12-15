"use client";

import {Dispatch, Fragment, ReactNode, SetStateAction, useEffect, useState} from "react";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "../ui/resizable";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "../ui/card";
import { DEFAULT_RUNNER_TYPE, Runner, RunnerType } from "@/lib/runners/abstract";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectGroup } from "../ui/select";
import { ButtonGroup } from "@/components/ui/button-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { ClockFadingIcon, PlayIcon } from "lucide-react";
import ReactCodeMirror from "@uiw/react-codemirror";
import { Model, ModelState } from "@/lib/model";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {useTheme} from "next-themes";
import {CopyButton} from "@/components/ui/copy-button";
import {CopyAcrossButton} from "@/components/ui/copy-across";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../ui/hover-card";
import { cn } from "cn";

interface WrapperProps {
  title: ReactNode,
  actions?: ReactNode[],
  children: ReactNode,
}

const Wrapper = ({ title, children, actions }: WrapperProps) => {
  return (
    <div className="flex w-full h-full">
      <Card className="flex flex-col grow m-2 gap-2 py-2 bg-secondary min-h-0">
        <CardHeader className="flex items-center justify-between shrink-0 px-4 py-0">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          {actions && actions.length > 0 && (
              <CardAction className="flex items-center gap-2 p-0 m-0">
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
  setState?: Dispatch<SetStateAction<string>>
}

const EditorPanel = ({ className = "border-1 h-full overflow-hidden rounded-xl", theme, state, setState }: CodePanelProps) => {
  return (
    <ReactCodeMirror className={className} height="100%" basicSetup={{lineNumbers: true}} theme={theme ?? "none"} value={state} onChange={setState} />
  );
};

const SolutionsPanel = ({ className, theme, state, setState }: CodePanelProps) => {
  return (
    <ReactCodeMirror className={cn(className, "border-1 h-full overflow-hidden rounded-xl")} height="100%" basicSetup={{highlightActiveLine: false, highlightActiveLineGutter: false}} theme={theme ?? "none"} value={state} editable={false} />
  );
}

export const ExamplesPanel = ({ className =  "border-1 h-full overflow-hidden rounded-xl", theme, state, setState }: CodePanelProps ) => {
  return (
      <Wrapper title="Example" actions={[<CopyButton content={state} />, <CopyAcrossButton state={state ?? ""} setState={setState!} />]}>
        <ReactCodeMirror className={className} height="100%" basicSetup={{highlightActiveLine: false, highlightActiveLineGutter: false}} theme={theme ?? "none"} value={state} editable={false} />
      </Wrapper>
  );
}

interface RunnerPanelProps {
  model: Model,
  setModel: Dispatch<SetStateAction<Model>>
}

export const RunnerPanel = ({ model, setModel }: RunnerPanelProps) => {
  const [runnerType, setRunnerType] = useState(DEFAULT_RUNNER_TYPE);

  const RUNNER_TYPES = [
    { label: "Local", value: RunnerType.Local },
    { label: "Remote", value: RunnerType.Remote }
  ];

  const solve = async () => setModel(await Runner.solve(model, "minion"));
  
  const SolveAction = () => {
    return (
      <ButtonGroup>
        <Select
          items={RUNNER_TYPES}
          value={runnerType}
          onValueChange={(value: string | null) => {
            setRunnerType(value as RunnerType);
            Runner.setInstance(value as RunnerType);
          }}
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
            <Button aria-label="Run" variant="outline" onClick={solve}>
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

      <ResizablePanel defaultSize="60%">
        <Tabs defaultValue="model" className="h-full w-full gap-0">
          <Wrapper
            title={
              <TabsList variant="line">
                <TabsTrigger value="model" className="text-sm">Model</TabsTrigger>
                <TabsTrigger value="parameters" className="text-sm">Parameters</TabsTrigger>
              </TabsList>
            }
            actions={[<CopyButton content={model.getModel()} />, <SolveAction />]} >

            <TabsContent value="model" className="h-full">
              <EditorPanel theme={theme} state={model.getModel()} setState={(v) => { setModel(model.withModel(v as string)) }} />
            </TabsContent>

            <TabsContent value="parameters" className="h-full">
              <EditorPanel theme={theme} state={model.getParametersAsEssence()} />
            </TabsContent>
          </Wrapper>
        </Tabs>
      </ResizablePanel>

      <ResizableHandle withHandle />

      <ResizablePanel defaultSize="40%">
        <Wrapper title={
          <div className="flex items-center gap-2">
            <span>Solutions</span>
            {
              model.getState() == ModelState.Pending &&
              <HoverCard>
                <HoverCardTrigger delay={20} closeDelay={20} render={<ClockFadingIcon color={theme == "light" ? "grey" : "lightgrey"} size="18" />} />
                <HoverCardContent className="flex flex-col gap-0.5">
                  <div className="font-semibold">Outdated!</div>
                  <div>The model has been changed since this output was generated. Re-run to get up-to-date results.</div>
                </HoverCardContent>
              </HoverCard>
            }
          </div>
        }>
          <SolutionsPanel className={model.getState() == ModelState.Pending ? "italic" : undefined} theme={theme} state={JSON.stringify(model.getSolutions(), null, 2)} />
        </Wrapper>
      </ResizablePanel>

    </ResizablePanelGroup>
  );
};
