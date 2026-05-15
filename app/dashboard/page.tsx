import { Brain, Plus, Sparkles } from "lucide-react";
import Link from "next/link";

const mockFlows = [
  {
    id: "demo-flow",
    title: "Biology Study Flow",
    description: "Summaries, flashcards and review questions from biology notes.",
    updatedAt: "Today",
  },
  {
    id: "chemistry-notes",
    title: "Chemistry Notes",
    description: "Convert chemistry lessons into active recall sessions.",
    updatedAt: "Yesterday",
  },
  {
    id: "history-review",
    title: "History Review",
    description: "Build connected learning flows for historical events.",
    updatedAt: "2 days ago",
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#070A12] text-white">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <header className="flex flex-col gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm text-white/50">
              <Brain className="h-4 w-4" />
              Neural Study
            </div>

            <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
              Your Study Flows
            </h1>

            <p className="mt-3 max-w-2xl text-white/60">
              Create visual AI-powered learning workflows. Start with notes,
              generate summaries, flashcards, questions, and review sessions.
            </p>
          </div>

          <Link
            href="/flows/demo-flow"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-medium text-black transition hover:bg-white/90"
          >
            <Plus className="h-4 w-4" />
            Create Flow
          </Link>
        </header>

        <section className="mt-8 grid gap-4 md:grid-cols-3">
          {mockFlows.map((flow) => (
            <Link
              key={flow.id}
              href={`/flows/${flow.id}`}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-white/20 hover:bg-white/[0.06]"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <Sparkles className="h-5 w-5 text-white" />
              </div>

              <h2 className="text-lg font-semibold">{flow.title}</h2>

              <p className="mt-2 min-h-12 text-sm leading-6 text-white/55">
                {flow.description}
              </p>

              <div className="mt-5 text-xs text-white/35">
                Updated {flow.updatedAt}
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
