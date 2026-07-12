import { useState } from "react";
import Analysis from "./Analysis";
import TreatmentPlan from "./TreatmentPlan";
import AboutUs from "./AboutUs";

export default function App() {
  const [screen, setScreen] = useState<"home" | "analysis" | "treatment" | "about">("home");
  const [selectedTumor, setSelectedTumor] = useState<string | null>(null);

  const navItems: Array<{
    label: string;
    screen: typeof screen;
  }> = [
    { label: "Home", screen: "home" },
    { label: "Analysis", screen: "analysis" },
    { label: "Treatment", screen: "treatment" },
    { label: "About", screen: "about" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-on-surface medical-grid">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(173,198,255,0.14),_transparent_36%),radial-gradient(circle_at_bottom_right,_rgba(78,222,163,0.08),_transparent_30%)]" />

      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <button
            onClick={() => setScreen("home")}
            className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-left transition-transform hover:scale-[1.01]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-primary font-bold">
              N
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-white">NeuroScan AI</div>
              <div className="text-[11px] uppercase tracking-[0.24em] text-on-surface-variant">
                Clinical preview
              </div>
            </div>
          </button>

          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => {
              const active = screen === item.screen;
              return (
                <button
                  key={item.label}
                  onClick={() => setScreen(item.screen)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    active
                      ? "bg-primary/15 text-primary glow-blue"
                      : "text-on-surface-variant hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-secondary sm:block">
              HIPAA-aware UI
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-primary">
              ⦿
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 min-h-screen px-4 pb-28 pt-28 sm:px-6 lg:pt-32">
        {screen === "home" && (
          <section className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
                Mission Brief 2024
              </div>

              <div className="space-y-5">
                <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                  Advancing neuro-diagnosis with a calmer, clinical AI workspace.
                </h1>
                <p className="max-w-2xl text-base leading-7 text-on-surface-variant sm:text-lg">
                  NeuroScan AI combines MRI review, tumor classification, and treatment
                  guidance in a single dark glass interface designed for high-trust medical
                  workflows.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => setScreen("analysis")}
                  className="primary-button rounded-xl px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.01]"
                >
                  Start Analysis
                </button>
                <button
                  onClick={() => setScreen("about")}
                  className="secondary-button rounded-xl px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.01]"
                >
                  View Mission
                </button>
                <button
                  onClick={() => setScreen("treatment")}
                  className="ghost-button rounded-xl px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.01]"
                >
                  Treatment Planning
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  ["Fast review", "Upload to result in a guided flow"],
                  ["Secure-by-default", "Dark clinical UI with clear warnings"],
                  ["Actionable output", "Detection and treatment in one place"],
                ].map(([title, body]) => (
                  <div key={title} className="stat-card rounded-2xl p-5">
                    <div className="text-sm font-semibold text-white">{title}</div>
                    <p className="mt-2 text-sm leading-6 text-on-surface-variant">{body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_top,_rgba(75,142,255,0.24),_transparent_42%)] blur-3xl" />
              <div className="glass-panel-strong overflow-hidden rounded-[2rem] p-6 shadow-2xl">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-primary">
                      Workflow
                    </div>
                    <div className="mt-3 text-2xl font-bold text-white">Scan → Classify → Guide</div>
                    <p className="mt-2 text-sm leading-6 text-on-surface-variant">
                      The experience is structured like a clinical light-table: upload first,
                      then review confidence, then move into treatment planning.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-secondary">
                      Signals
                    </div>
                    <div className="mt-3 space-y-4">
                      {[
                        ["Roboflow", 92],
                        ["Clinical confidence", 78],
                        ["Model reachability", 84],
                      ].map(([label, value]) => (
                        <div key={label as string}>
                          <div className="mb-2 flex items-center justify-between text-sm text-white">
                            <span>{label}</span>
                            <span>{value}%</span>
                          </div>
                          <div className="progress-track h-2 overflow-hidden rounded-full">
                            <div className="progress-fill h-full rounded-full" style={{ width: `${value}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-on-surface-variant">Upload</div>
                    <div className="mt-2 text-sm text-white">MRI scan workspace</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-on-surface-variant">Review</div>
                    <div className="mt-2 text-sm text-white">Confidence bars and result summary</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-on-surface-variant">Plan</div>
                    <div className="mt-2 text-sm text-white">AI-generated treatment report</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {screen === "analysis" && (
          <Analysis
            onBack={() => setScreen("home")}
            onSelectTumor={(tumor) => {
              setSelectedTumor(tumor);
              setScreen("treatment");
            }}
          />
        )}

        {screen === "treatment" && (
          <TreatmentPlan onBack={() => setScreen("home")} selectedTumor={selectedTumor} />
        )}

        {screen === "about" && <AboutUs onBack={() => setScreen("home")} />}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-black/55 backdrop-blur-xl md:hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-4 px-2 py-2">
          {navItems.map((item) => {
            const active = screen === item.screen;
            return (
              <button
                key={item.label}
                onClick={() => setScreen(item.screen)}
                className={`flex flex-col items-center gap-1 rounded-2xl px-2 py-3 text-[11px] font-medium transition-all ${
                  active
                    ? "bg-secondary/15 text-secondary glow-emerald"
                    : "text-on-surface-variant"
                }`}
              >
                <span className="text-base">◌</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}