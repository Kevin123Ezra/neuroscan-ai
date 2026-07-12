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
<<<<<<< HEAD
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
=======
    }
  ];

  return (
    <div
      className="relative min-h-screen text-white overflow-hidden"
      style={{ background: "linear-gradient(135deg,#0f172a,#1e293b,#0f172a)" }}
    >
      {/* Glowing Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, #10b98133 1px, transparent 1px),
              linear-gradient(to bottom, #06b6d433 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px"
          }}
        ></div>
      </div>

      {/* Animated Orbs */}
      <motion.div
        className="absolute top-24 left-10 w-80 h-80 rounded-full blur-3xl opacity-30"
        style={{
          background: "radial-gradient(circle,rgba(16,185,129,0.5),transparent)"
        }}
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      ></motion.div>

      <motion.div
        className="absolute bottom-10 right-10 w-80 h-80 rounded-full blur-3xl opacity-30"
        style={{
          background: "radial-gradient(circle,rgba(139,92,246,0.5),transparent)"
        }}
        animate={{ x: [0, -60, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      ></motion.div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20">

        {/* Header */}
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold text-center mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
            Visionary Minds
          </span>
        </motion.h1>

        <motion.p
          className="text-xl text-gray-300 text-center max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          We are a student-driven team focused on transforming healthcare
          diagnostics using AI-powered brain tumor detection systems.
        </motion.p>

        {/* Mission */}
        <motion.div
          className="mt-16 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
            <span className="text-5xl">🧠</span> Our Mission
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed">
            To revolutionize medical imaging with intelligent, accurate, and
            accessible tumor detection tools. Our goal is to assist healthcare
            professionals with AI systems that bring clarity, speed, and
            precision to diagnosis.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="font-semibold text-white text-xl">Fast Results</h3>
              <p className="text-gray-400 text-sm">Under 60 seconds per scan</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
              <div className="text-3xl mb-3">🎯</div>
              <h3 className="font-semibold text-white text-xl">High Accuracy</h3>
              <p className="text-gray-400 text-sm">Precision-driven detections</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
              <div className="text-3xl mb-3">🤝</div>
              <h3 className="font-semibold text-white text-xl">
                Designed for Hospitals
              </h3>
              <p className="text-gray-400 text-sm">Built for real-world use</p>
            </div>
          </div>
        </motion.div>

        {/* TEAM */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-4xl font-bold text-center mb-10">Meet the Team</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 place-items-center">
>>>>>>> 99a0c5503410b717a6c07fb418df4dcdf3664da4
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
<<<<<<< HEAD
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
=======
                transition={{ delay: 0.1 * i }}
                whileHover={{ y: -10, scale: 1.08 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 w-[320px] h-[360px] text-center relative shadow-2xl"
              >
                {/* Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${member.gradient} opacity-20 blur-2xl rounded-3xl`} />

                {/* Avatar */}
                <div className="relative z-10">
                  <div className={`w-40 h-40 mx-auto rounded-full flex items-center justify-center text-7xl bg-gradient-to-br ${member.gradient}`}>
                    {member.icon}
                  </div>

                  <h3 className="text-2xl font-bold mt-5">{member.name}</h3>
                  <p
                    className={`font-medium bg-gradient-to-r ${member.gradient} text-transparent bg-clip-text`}
                  >
                    {member.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
>>>>>>> 99a0c5503410b717a6c07fb418df4dcdf3664da4
      </div>
    </div>
  );
}
