import { motion } from "framer-motion";
 
export default function AboutUs({ onBack }: { onBack: () => void }) {
  const team = [
    {
      name: "Kevin",
      role: "Lead Developer",
      icon: "🚀",
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      name: "Akash",
      role: "AI Engineer",
      icon: "⚡",
      gradient: "from-amber-500 to-red-500"
    },
  ];
 
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-on-surface">
      <div className="absolute inset-0 medical-grid opacity-60" />
      <motion.div
        className="absolute left-8 top-16 h-80 w-80 rounded-full bg-primary/10 blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, -24, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-0 right-8 h-96 w-96 rounded-full bg-secondary/10 blur-[130px]"
        animate={{ x: [0, -50, 0], y: [0, 24, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      />
 
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-4 sm:px-6">
        <div className="glass-panel sticky top-4 z-20 mb-8 flex items-center justify-between rounded-2xl px-4 py-3 shadow-2xl backdrop-blur-xl">
          <button
            onClick={onBack}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-white transition hover:bg-white/10"
          >
            <span>←</span>
            <span>Back</span>
          </button>
          <div className="text-center">
            <div className="text-[11px] uppercase tracking-[0.28em] text-primary">About Us</div>
            <h1 className="text-xl font-bold text-white sm:text-2xl">Mind Blasters</h1>
          </div>
          <div className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-secondary sm:block">
            Team and mission
          </div>
        </div>
 
        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
              Mission brief 2024
            </div>
            <motion.h2
              className="max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl"
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Advancing neuro-diagnosis through computational excellence.
            </motion.h2>
            <motion.p
              className="max-w-2xl text-base leading-7 text-on-surface-variant sm:text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              We bridge the gap between complex neurological data and actionable medical
              insights with AI-powered MRI analysis, treatment synthesis, and a visual system
              built to support focus under pressure.
            </motion.p>
 
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["Fast results", "Under 60 seconds per scan"],
                ["High accuracy", "Precision-driven detections"],
                ["Designed for hospitals", "Built for real-world use"],
              ].map(([title, body]) => (
                <div key={title} className="stat-card rounded-2xl p-5">
                  <div className="text-sm font-semibold text-white">{title}</div>
                  <p className="mt-2 text-sm leading-6 text-on-surface-variant">{body}</p>
                </div>
              ))}
            </div>
          </div>
 
          <div className="glass-panel-strong rounded-[2rem] p-6 sm:p-8">
            <div className="rounded-2xl border border-white/10 bg-black/25 p-5">
              <div className="text-[11px] uppercase tracking-[0.28em] text-secondary">Precision-engineered intelligence</div>
              <p className="mt-3 text-sm leading-7 text-on-surface-variant">
                Roboflow handles the visual analysis layer and the interface should reflect
                that single-model pipeline with clean hierarchy, strong contrast, and a
                limited but intentional color system.
              </p>
 
              <div className="mt-5 grid gap-4 sm:grid-cols-1">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-[11px] uppercase tracking-[0.24em] text-primary">Roboflow</div>
                  <p className="mt-2 text-sm leading-6 text-white">Computer vision model inference and scan classification.</p>
                </div>
              </div>
            </div>
 
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-[11px] uppercase tracking-[0.28em] text-on-surface-variant">Clinical mandate</div>
              <p className="mt-3 text-sm leading-7 text-on-surface-variant">
                The platform is not meant to replace clinicians. It should feel like a focused
                diagnostic assistant: precise, calm, and easy to scan when the task becomes
                complex.
              </p>
            </div>
          </div>
        </section>
 
        <section className="mt-10">
          <div className="mb-6">
            <div className="text-[11px] uppercase tracking-[0.28em] text-primary">Expertise</div>
            <h3 className="mt-2 text-2xl font-bold text-white">The minds behind the tech</h3>
          </div>
 
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * i }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-panel rounded-3xl p-5"
              >
                <div className={`mb-5 rounded-2xl bg-gradient-to-br ${member.gradient} p-[1px]`}>
                  <div className="aspect-square rounded-[1.2rem] bg-black/60 p-5">
                    <div className="flex h-full items-center justify-center rounded-[1rem] text-6xl">
                      {member.icon}
                    </div>
                  </div>
                </div>
 
                <h4 className="text-xl font-bold text-white">{member.name}</h4>
                <p className={`mt-1 text-sm font-semibold bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent`}>
                  {member.role}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
 
        <section className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            ["Uncompromising trust", "We keep privacy and clinical clarity front and center."],
            ["Rapid insights", "Reducing diagnosis time from days to seconds."],
            ["Global access", "Democratizing neuro-diagnostic tools across locations."],
          ].map(([title, body]) => (
            <div key={title} className="stat-card rounded-2xl p-5">
              <div className="text-sm font-semibold text-white">{title}</div>
              <p className="mt-2 text-sm leading-6 text-on-surface-variant">{body}</p>
            </div>
          ))}
        </section>
 
        <footer className="mt-12 border-t border-white/10 pt-6 text-center text-xs uppercase tracking-[0.24em] text-on-surface-variant">
          © 2024 NeuroScan AI • Clinical exploration UI
        </footer>
      </div>
    </div>
  );
}