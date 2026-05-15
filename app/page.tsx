export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#070A12] text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 text-center">
        <div className="mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70">
          Neural Study MVP
        </div>

        <h1 className="max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
          Build AI-powered study flows visually.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
          Create learning workflows with connected nodes: input notes, generate
          summaries, flashcards, questions, and review sessions on an infinite
          canvas.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="/dashboard"
            className="rounded-xl bg-white px-6 py-3 font-medium text-black transition hover:bg-white/90"
          >
            Open Dashboard
          </a>

          <a
            href="/flows/demo-flow"
            className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10"
          >
            Try Flow Editor
          </a>
        </div>
      </section>
    </main>
  );
}
