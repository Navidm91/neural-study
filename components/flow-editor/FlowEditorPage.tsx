"use client";

import {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  addEdge,
  useEdgesState,
  useNodesState,
  type Connection,
  type Edge,
  type Node,
} from "@xyflow/react";
import {
  Brain,
  FileText,
  HelpCircle,
  Layers,
  ListChecks,
  Plus,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";

type FlowEditorPageProps = {
  flowId: string;
};

type NodeKind = "input" | "summary" | "flashcards" | "questions";

const initialNodes: Node[] = [
  {
    id: "input-1",
    type: "input",
    position: { x: 100, y: 160 },
    data: {
      label: "Biology Notes",
      description: "Photosynthesis happens in chloroplasts...",
      kind: "input",
    },
  },
  {
    id: "summary-1",
    position: { x: 460, y: 120 },
    data: {
      label: "Summary Generator",
      description: "Generate a clean summary from the input notes.",
      kind: "summary",
    },
  },
  {
    id: "flashcards-1",
    position: { x: 460, y: 300 },
    data: {
      label: "Flashcards",
      description: "Create active recall flashcards.",
      kind: "flashcards",
    },
  },
];

const initialEdges: Edge[] = [
  {
    id: "edge-input-summary",
    source: "input-1",
    target: "summary-1",
    animated: true,
  },
  {
    id: "edge-input-flashcards",
    source: "input-1",
    target: "flashcards-1",
    animated: true,
  },
];

function getNodeInfo(kind: NodeKind) {
  if (kind === "input") {
    return {
      title: "Input Node",
      icon: FileText,
      color: "bg-blue-500/15 text-blue-200 border-blue-400/20",
      description: "Use this node to add text, notes, documents or raw study material.",
    };
  }

  if (kind === "summary") {
    return {
      title: "Summary Node",
      icon: Sparkles,
      color: "bg-purple-500/15 text-purple-200 border-purple-400/20",
      description: "This node will generate a structured summary from connected inputs.",
    };
  }

  if (kind === "flashcards") {
    return {
      title: "Flashcards Node",
      icon: Layers,
      color: "bg-emerald-500/15 text-emerald-200 border-emerald-400/20",
      description: "This node will create question/answer flashcards for review.",
    };
  }

  return {
    title: "Questions Node",
    icon: HelpCircle,
    color: "bg-orange-500/15 text-orange-200 border-orange-400/20",
    description: "This node will create practice questions from your learning material.",
  };
}

function FlowEditorInner({ flowId }: FlowEditorPageProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>("input-1");

  const selectedNode = useMemo(() => {
    return nodes.find((node) => node.id === selectedNodeId) ?? null;
  }, [nodes, selectedNodeId]);

  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((currentEdges) =>
        addEdge(
          {
            ...connection,
            animated: true,
          },
          currentEdges
        )
      );
    },
    [setEdges]
  );

  const addNode = useCallback(
    (kind: NodeKind) => {
      const id = `${kind}-${Date.now()}`;

      const labelMap: Record<NodeKind, string> = {
        input: "New Input",
        summary: "Summary Generator",
        flashcards: "Flashcards",
        questions: "Practice Questions",
      };

      const descriptionMap: Record<NodeKind, string> = {
        input: "Paste your study notes here.",
        summary: "Generate a summary from connected content.",
        flashcards: "Generate flashcards from connected content.",
        questions: "Generate practice questions from connected content.",
      };

      const newNode: Node = {
        id,
        position: {
          x: 180 + Math.random() * 250,
          y: 180 + Math.random() * 250,
        },
        data: {
          label: labelMap[kind],
          description: descriptionMap[kind],
          kind,
        },
      };

      setNodes((currentNodes) => [...currentNodes, newNode]);
      setSelectedNodeId(id);
    },
    [setNodes]
  );

  return (
    <main className="flex h-screen w-screen overflow-hidden bg-[#070A12] text-white">
      <aside className="flex w-[280px] shrink-0 flex-col border-r border-white/10 bg-[#090D18]">
        <div className="border-b border-white/10 p-5">
          <Link href="/dashboard" className="flex items-center gap-2 text-sm text-white/50">
            <Brain className="h-4 w-4" />
            Back to Dashboard
          </Link>

          <h1 className="mt-5 text-xl font-bold">Flow Editor</h1>
          <p className="mt-1 text-sm text-white/45">Flow ID: {flowId}</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="mb-3 text-xs font-medium uppercase tracking-wider text-white/35">
            Node Library
          </div>

          <div className="space-y-3">
            <button
              onClick={() => addNode("input")}
              className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left transition hover:bg-white/[0.06]"
            >
              <FileText className="h-5 w-5 text-blue-300" />
              <div>
                <div className="text-sm font-medium">Input</div>
                <div className="text-xs text-white/40">Text or notes</div>
              </div>
            </button>

            <button
              onClick={() => addNode("summary")}
              className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left transition hover:bg-white/[0.06]"
            >
              <Sparkles className="h-5 w-5 text-purple-300" />
              <div>
                <div className="text-sm font-medium">Summary</div>
                <div className="text-xs text-white/40">AI summary</div>
              </div>
            </button>

            <button
              onClick={() => addNode("flashcards")}
              className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left transition hover:bg-white/[0.06]"
            >
              <Layers className="h-5 w-5 text-emerald-300" />
              <div>
                <div className="text-sm font-medium">Flashcards</div>
                <div className="text-xs text-white/40">Active recall</div>
              </div>
            </button>

            <button
              onClick={() => addNode("questions")}
              className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left transition hover:bg-white/[0.06]"
            >
              <HelpCircle className="h-5 w-5 text-orange-300" />
              <div>
                <div className="text-sm font-medium">Questions</div>
                <div className="text-xs text-white/40">Practice tests</div>
              </div>
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 p-4">
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-medium text-black transition hover:bg-white/90">
            <Plus className="h-4 w-4" />
            Run Flow
          </button>
        </div>
      </aside>

      <section className="relative flex-1">
        <div className="absolute left-5 top-5 z-10 rounded-2xl border border-white/10 bg-[#090D18]/90 px-4 py-3 shadow-2xl backdrop-blur">
          <div className="text-sm font-medium">Canvas Workspace</div>
          <div className="text-xs text-white/40">
            Drag nodes, connect handles, zoom and pan.
          </div>
        </div>

        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={(_, node) => setSelectedNodeId(node.id)}
          onPaneClick={() => setSelectedNodeId(null)}
          fitView
          className="bg-[#070A12]"
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={22}
            size={1}
            color="rgba(255,255,255,0.18)"
          />
          <Controls />
          <MiniMap
            nodeColor={() => "#ffffff"}
            maskColor="rgba(7, 10, 18, 0.75)"
            pannable
            zoomable
          />
        </ReactFlow>
      </section>

      <aside className="w-[320px] shrink-0 border-l border-white/10 bg-[#090D18] p-5">
        <div className="mb-5 flex items-center gap-2">
          <ListChecks className="h-5 w-5 text-white/70" />
          <h2 className="font-semibold">Inspector</h2>
        </div>

        {!selectedNode ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/45">
            Select a node to edit its settings and see details.
          </div>
        ) : (
          <InspectorPanel node={selectedNode} />
        )}
      </aside>
    </main>
  );
}

function InspectorPanel({ node }: { node: Node }) {
  const kind = (node.data?.kind ?? "input") as NodeKind;
  const info = getNodeInfo(kind);
  const Icon = info.icon;

  return (
    <div className="space-y-4">
      <div className={`rounded-2xl border p-4 ${info.color}`}>
        <div className="flex items-center gap-3">
          <Icon className="h-5 w-5" />
          <div>
            <div className="font-semibold">{info.title}</div>
            <div className="text-xs opacity-70">ID: {node.id}</div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <div className="mb-2 text-xs font-medium uppercase tracking-wider text-white/35">
          Name
        </div>
        <div className="text-lg font-semibold">{String(node.data?.label ?? "Untitled")}</div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <div className="mb-2 text-xs font-medium uppercase tracking-wider text-white/35">
          Description
        </div>
        <p className="text-sm leading-6 text-white/55">
          {String(node.data?.description ?? info.description)}
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <div className="mb-3 text-xs font-medium uppercase tracking-wider text-white/35">
          Position
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl bg-black/20 p-3">
            <div className="text-white/35">X</div>
            <div className="font-medium">{Math.round(node.position.x)}</div>
          </div>

          <div className="rounded-xl bg-black/20 p-3">
            <div className="text-white/35">Y</div>
            <div className="font-medium">{Math.round(node.position.y)}</div>
          </div>
        </div>
      </div>

      <button className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white transition hover:bg-white/[0.08]">
        Configure Node
      </button>
    </div>
  );
}

export default function FlowEditorPage({ flowId }: FlowEditorPageProps) {
  return (
    <ReactFlowProvider>
      <FlowEditorInner flowId={flowId} />
    </ReactFlowProvider>
  );
}
