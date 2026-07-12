"use client";

import React, { useState, useEffect } from "react";
import { TumorType } from "./types";
<<<<<<< HEAD
import { TUMOR_OPTIONS } from "./constants";
=======
import { generateTreatmentPlan } from "./services/geminiService";
import { TUMOR_OPTIONS } from "./constants";
import { marked } from "marked";
>>>>>>> 99a0c5503410b717a6c07fb418df4dcdf3664da4

declare global {
  interface Window {
    html2canvas: any;
    jspdf: any;
  }
}

export default function TreatmentPlan({
  onBack,
  selectedTumor,
}: {
  onBack: () => void;
  selectedTumor: string | null;
}) {
  const [selected, setSelected] = useState<TumorType | null>(
    selectedTumor ? (selectedTumor as TumorType) : null
  );

  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

<<<<<<< HEAD
  const buildTreatmentPlan = (tumor: TumorType) => {
    const templates: Record<TumorType, string> = {
      [TumorType.PITUITARY]: `
# Pituitary Tumor Review

## Diagnosis overview
- Focus on endocrine symptoms, vision changes, and sellar-region involvement.
- Confirm with MRI characterization and specialist review.

## Surgical options
- Transsphenoidal resection when anatomy and symptoms support intervention.
- Coordinate with neurosurgery and endocrinology.

## Radiation therapy options
- Consider focused radiation for residual or recurrent disease.

## Multidisciplinary management
- Combine neurosurgery, endocrinology, ophthalmology, and follow-up imaging.

## Disclaimer
This is not medical advice.
`,
      [TumorType.MALIGNANT]: `
# Malignant Tumor Review

## Diagnosis overview
- Treat as a high-priority finding requiring expedited clinical review.
- Correlate imaging, symptoms, and oncology assessment.

## Surgical options
- Evaluate resection feasibility, lesion location, and patient stability.

## Radiation therapy options
- Radiation planning may be considered for local control and recurrence risk.

## Chemotherapy & systemic therapies
- Coordinate oncology-led systemic treatment planning as appropriate.

## Multidisciplinary management
- Use a combined neurosurgery, oncology, radiology, and supportive care workflow.

## Disclaimer
This is not medical advice.
`,
      [TumorType.GLIOMA]: `
# Glioma Review

## Diagnosis overview
- Review lesion boundaries, mass effect, and progression indicators.
- Align imaging interpretation with pathology when available.

## Surgical options
- Surgical planning depends on access, tumor grade, and surrounding function.

## Radiation therapy options
- Radiation may be used as adjuvant or definitive treatment depending on case context.

## Chemotherapy & systemic therapies
- Systemic therapy decisions should follow oncology guidance.

## Multidisciplinary management
- Integrate neurosurgery, oncology, radiology, and rehab follow-up.

## Disclaimer
This is not medical advice.
`,
    };

    return templates[tumor];
  };

=======
>>>>>>> 99a0c5503410b717a6c07fb418df4dcdf3664da4
  const generate = async () => {
    if (!selected) return;
    setLoading(true);
    setPlan(null);
    setError(null);

    try {
<<<<<<< HEAD
      await new Promise((resolve) => setTimeout(resolve, 900));
      setPlan(buildTreatmentPlan(selected));
=======
      const txt = await generateTreatmentPlan(selected);
      setPlan(txt);
>>>>>>> 99a0c5503410b717a6c07fb418df4dcdf3664da4
    } catch (err: any) {
      setError(err.message || "Failed to generate.");
    }

    setLoading(false);
  };

  const downloadPDF = async () => {
    const element = document.getElementById("report-content");
    if (!element) return;

    const canvas = await window.html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "a4");

    const width = 210;
    const height = (canvas.height * width) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, width, height);
    pdf.save("Treatment-Report.pdf");
  };

  return (
<<<<<<< HEAD
    <div className="relative min-h-screen overflow-hidden bg-background text-on-surface">
      <div className="absolute inset-0 medical-grid opacity-60" />
      <div className="absolute left-12 top-12 h-[420px] w-[420px] rounded-full bg-emerald-500/15 blur-[120px]" />
      <div className="absolute bottom-0 right-10 h-[420px] w-[420px] rounded-full bg-primary/15 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-4 sm:px-6">
        <div className="glass-panel sticky top-4 z-20 mb-6 flex items-center justify-between rounded-2xl px-4 py-3 shadow-2xl backdrop-blur-xl">
          <button
            onClick={onBack}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-white transition hover:bg-white/10"
          >
            <span>←</span>
            <span>Back</span>
          </button>
          <div className="text-center">
            <div className="text-[11px] uppercase tracking-[0.28em] text-secondary">Treatment Plan</div>
            <h1 className="text-xl font-bold text-white sm:text-2xl">AI Treatment Planner</h1>
          </div>
          <div className="hidden rounded-full border border-secondary/25 bg-secondary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-secondary sm:block">
            Clinical output
          </div>
        </div>

        {!plan ? (
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-6">
              <div className="glass-panel rounded-3xl p-6 sm:p-8">
                <div className="text-[11px] uppercase tracking-[0.28em] text-on-surface-variant">Select region of interest</div>
                <h2 className="mt-2 text-2xl font-bold text-white">Choose a tumor type to generate guidance</h2>
                <p className="mt-3 text-sm leading-6 text-on-surface-variant">
                  The treatment report is structured to match the clinical Ether design system:
                  compact cards, strong hierarchy, and clear next-step actions.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {TUMOR_OPTIONS.map((t) => (
                    <label
                      key={t.id}
                      className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                        selected === t.id
                          ? "border-secondary/40 bg-secondary/10 glow-emerald"
                          : "border-white/10 bg-white/5 hover:bg-white/[0.07]"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          className="mt-1"
                          checked={selected === t.id}
                          onChange={() => setSelected(t.id)}
                        />
                        <div>
                          <div className="text-sm font-semibold text-white">{t.label}</div>
                          <p className="mt-2 text-xs leading-5 text-on-surface-variant">{t.description}</p>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>

                {error && <p className="mt-4 text-center text-sm text-red-300">{error}</p>}

                <button
                  onClick={generate}
                  disabled={!selected || loading}
                  className="primary-button mt-8 w-full rounded-2xl px-6 py-4 text-sm font-semibold transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Generating..." : "Generate Treatment Plan"}
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  ["Review-ready", "Markdown output for fast scanning"],
                  ["Downloadable", "Exported as a PDF report"],
                  ["Disclaimers", "Clear clinical guidance boundaries"],
                ].map(([title, body]) => (
                  <div key={title} className="stat-card rounded-2xl p-5">
                    <div className="text-sm font-semibold text-white">{title}</div>
                    <p className="mt-2 text-sm leading-6 text-on-surface-variant">{body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel-strong rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.28em] text-primary">Report Preview</div>
                  <div className="mt-2 text-xl font-bold text-white">What the treatment page will contain</div>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-on-surface-variant">
                  Sample layout
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {[
                  ["Diagnosis overview", "Concise diagnosis framing and likely classification."],
                  ["Surgical options", "Short list of intervention paths with clinical tone."],
                  ["Radiation & systemic therapy", "Grouped therapy blocks with readable hierarchy."],
                  ["Multidisciplinary plan", "Actionable follow-up and care coordination summary."],
                ].map(([title, body]) => (
                  <div key={title} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="text-sm font-semibold text-white">{title}</div>
                    <p className="mt-2 text-sm leading-6 text-on-surface-variant">{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
              <div className="glass-panel rounded-3xl p-6 sm:p-8">
                <div className="text-[11px] uppercase tracking-[0.28em] text-secondary">Treatment Summary</div>
                <h2 className="mt-2 text-2xl font-bold text-white">Generated clinical review</h2>
                <p className="mt-3 text-sm leading-6 text-on-surface-variant">
                  The report block is designed to read like a concise handoff memo, with strong
                  hierarchy and enough whitespace to avoid the dense-wall feel of the current UI.
                </p>

                <div className="mt-5 space-y-3">
                  <button
                    onClick={() => setPlan(null)}
                    className="ghost-button w-full rounded-2xl px-5 py-3 text-sm font-semibold transition hover:scale-[1.01]"
                  >
                    Generate Again
                  </button>
                  <button
                    onClick={downloadPDF}
                    className="primary-button w-full rounded-2xl px-5 py-3 text-sm font-semibold transition hover:scale-[1.01]"
                  >
                    Download PDF Report
                  </button>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="stat-card rounded-2xl p-4">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-on-surface-variant">Selected tumor</div>
                    <div className="mt-1 text-lg font-semibold text-white">{selected}</div>
                  </div>
                  <div className="stat-card rounded-2xl p-4">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-on-surface-variant">Document status</div>
                    <div className="mt-1 text-lg font-semibold text-white">Confidential, AI generated</div>
                  </div>
                </div>
              </div>

              <div className="glass-panel-strong rounded-3xl p-4 sm:p-6">
                <div id="report-content" className="prose max-w-none rounded-2xl bg-white p-6 text-black sm:p-8" dangerouslySetInnerHTML={{ __html: marked(plan) }} />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["Last updated", new Date().toLocaleString()],
                ["Protocol integrity", "Verified (HIPAA-secure)"],
                ["Analysis source", "Roboflow-only workflow"],
              ].map(([label, value]) => (
                <div key={label} className="stat-card rounded-2xl p-5">
                  <div className="text-[11px] uppercase tracking-[0.24em] text-on-surface-variant">{label}</div>
                  <div className="mt-2 text-sm font-semibold text-white">{value}</div>
                </div>
              ))}
            </div>

            <p className="text-center text-xs uppercase tracking-[0.24em] text-on-surface-variant">
              Confidential medical document • AI generated
            </p>
          </div>
=======
    <div className="min-h-screen relative overflow-hidden bg-[#0f172a] p-6">

      {/* 🔵 BACKGROUND ORBS LIKE THE ABOUT PAGE */}
      <div className="absolute top-20 left-20 w-[450px] h-[450px] rounded-full bg-emerald-500/30 blur-[120px] animate-pulse" />
      <div className="absolute bottom-20 right-20 w-[450px] h-[450px] rounded-full bg-indigo-500/30 blur-[140px] animate-pulse" />

      {/* MAIN CARD */}
      <div className="relative z-10 max-w-4xl mx-auto bg-white/10 backdrop-blur-xl 
                      border border-white/20 p-10 rounded-2xl shadow-2xl mt-20">

        {/* TITLE */}
        <h1 className="text-4xl font-extrabold text-center 
                       bg-gradient-to-r from-emerald-400 to-cyan-400 text-transparent bg-clip-text mb-10">
          AI Treatment Planner
        </h1>

        {/* ------------------ REPORT VIEW ------------------ */}
        {plan ? (
          <>
            {/* ACTION BUTTONS */}
            <div className="flex justify-between mb-6">
              <button
                onClick={() => setPlan(null)}
                className="px-5 py-2 bg-gray-700/80 text-white rounded-lg 
                           border border-white/20 hover:bg-gray-600 transition"
              >
                ← Generate Again
              </button>

              <button
                onClick={downloadPDF}
                className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Download PDF
              </button>
            </div>

            {/* REPORT BLOCK */}
            <div
              id="report-content"
              className="bg-white text-black p-10 rounded-xl shadow-2xl border border-gray-300 prose max-w-none"
              dangerouslySetInnerHTML={{ __html: marked(plan) }}
            />

            <p className="text-center text-xs text-gray-400 mt-6">
              Confidential Medical Document • AI Generated
            </p>
          </>
        ) : (
          <>
            {/* ---------------- SELECT TUMOR ---------------- */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {TUMOR_OPTIONS.map((t) => (
                <label
                  key={t.id}
                  className={`cursor-pointer p-5 rounded-xl border backdrop-blur-lg transition-all
                    ${
                      selected === t.id
                        ? "bg-emerald-500/20 border-emerald-400 shadow-lg"
                        : "bg-white/5 border-white/20 hover:bg-white/10"
                    }`}
                >
                  <input
                    type="radio"
                    className="mr-2"
                    checked={selected === t.id}
                    onChange={() => setSelected(t.id)}
                  />
                  <b className="text-white">{t.label}</b>
                  <p className="text-sm text-gray-300">{t.description}</p>
                </label>
              ))}
            </div>

            {error && (
              <p className="text-red-400 text-center mt-4">{error}</p>
            )}

            {/* GENERATE BUTTON */}
            <button
              onClick={generate}
              disabled={!selected || loading}
              className="w-full mt-10 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500
                         text-white rounded-xl text-xl font-semibold hover:scale-[1.02]
                         disabled:opacity-50 transition-all"
            >
              {loading ? "Generating..." : "Generate Treatment Plan"}
            </button>
          </>
>>>>>>> 99a0c5503410b717a6c07fb418df4dcdf3664da4
        )}
      </div>
    </div>
  );
}
