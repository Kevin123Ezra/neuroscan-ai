<<<<<<< HEAD
import React, { useEffect, useMemo, useState, ChangeEvent } from "react";
=======
import React, { useState, ChangeEvent } from "react";
>>>>>>> 99a0c5503410b717a6c07fb418df4dcdf3664da4
import { motion } from "framer-motion";

export default function Analysis({
  onBack,
  onSelectTumor,
}: {
  onBack: () => void;
  onSelectTumor: (tumor: string) => void;
}) {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
<<<<<<< HEAD
  const [confidenceThreshold, setConfidenceThreshold] = useState(85);
  const [priorityQueue, setPriorityQueue] = useState(true);
  const [roboflowStatus, setRoboflowStatus] = useState<"checking" | "online" | "offline">("checking");
  const [roboflowMessage, setRoboflowMessage] = useState("Checking model endpoint...");
=======
>>>>>>> 99a0c5503410b717a6c07fb418df4dcdf3664da4

  const ROBOFLOW_API_KEY = import.meta.env.VITE_ROBOFLOW_API_KEY;
  const ROBOFLOW_MODEL = import.meta.env.VITE_ROBOFLOW_MODEL;
  const ROBOFLOW_VERSION = import.meta.env.VITE_ROBOFLOW_VERSION;

<<<<<<< HEAD
  useEffect(() => {
    const checkModel = async () => {
      if (!ROBOFLOW_API_KEY || !ROBOFLOW_MODEL || !ROBOFLOW_VERSION) {
        setRoboflowStatus("offline");
        setRoboflowMessage("Roboflow env vars missing");
        return;
      }

      try {
        const response = await fetch(
          `https://detect.roboflow.com/${ROBOFLOW_MODEL}/${ROBOFLOW_VERSION}?api_key=${ROBOFLOW_API_KEY}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
              Accept: "application/json",
            },
            body: "",
          }
        );

        setRoboflowStatus("online");
        setRoboflowMessage(response.ok ? "Roboflow model online" : `Roboflow reachable (${response.status})`);
      } catch {
        setRoboflowStatus("offline");
        setRoboflowMessage("Roboflow endpoint unreachable");
      }
    };

    checkModel();
  }, [ROBOFLOW_API_KEY, ROBOFLOW_MODEL, ROBOFLOW_VERSION]);
=======
  console.log("ENV LOADED:", ROBOFLOW_API_KEY, ROBOFLOW_MODEL, ROBOFLOW_VERSION);
>>>>>>> 99a0c5503410b717a6c07fb418df4dcdf3664da4

  // ------------------------------
  // Image Upload
  // ------------------------------
  const handleUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setImage(file);
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  // ------------------------------
  // Call Roboflow
  // ------------------------------
  const sendToRoboflow = async () => {
    if (!image) return;

    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", image);

      const response = await fetch(
        `https://detect.roboflow.com/${ROBOFLOW_MODEL}/${ROBOFLOW_VERSION}?api_key=${ROBOFLOW_API_KEY}`,
        { method: "POST", body: formData }
      );

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setResult({ error: "Failed to get response" });
    }

    setLoading(false);
  };

  // ------------------------------
  // Convert Raw Confidences → Percent Bars
  // ------------------------------
<<<<<<< HEAD
  const percentBars = useMemo(() => {
    const predictions = result?.predictions;
    if (!predictions) return null;

    if (Array.isArray(predictions)) {
      return predictions
        .map((item: any) => ({
          name: item.class ?? item.label ?? item.name ?? "Finding",
          value: Number(item.confidence ?? item.probability ?? 0),
        }))
        .sort((a, b) => b.value - a.value);
    }

    return [
      { name: "Glioma", value: predictions?.glioma?.confidence ?? 0 },
      { name: "Meningioma", value: predictions?.meningioma?.confidence ?? 0 },
      { name: "Pituitary", value: predictions?.pituitary?.confidence ?? 0 },
      { name: "No Tumor", value: predictions?.notumor?.confidence ?? 0 },
    ].filter((item) => item.value > 0 || result?.predictions);
  }, [result]);

  const predicted =
    result?.predicted_classes?.[0] ??
    percentBars?.[0]?.name ??
    result?.predictions?.[0]?.class ??
    null;

  const workflowStep = loading ? 2 : image ? (result ? 3 : 2) : 1;

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-on-surface">
      <div className="absolute inset-0 opacity-60">
        <div className="medical-grid absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-4 sm:px-6 lg:pt-2">
        <div className="glass-panel sticky top-4 z-20 mb-6 flex items-center justify-between rounded-2xl px-4 py-3 shadow-2xl backdrop-blur-xl">
          <button
            onClick={onBack}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-white transition hover:bg-white/10"
          >
            <span>←</span>
            <span>Back</span>
          </button>
          <div className="text-center">
            <div className="text-[11px] uppercase tracking-[0.28em] text-primary">MRI Analysis</div>
            <h1 className="text-xl font-bold text-white sm:text-2xl">MRI Scan Workspace</h1>
          </div>
          <div
            className={`hidden rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] sm:block ${
              roboflowStatus === "online"
                ? "border-secondary/25 bg-secondary/10 text-secondary"
                : "border-red-400/25 bg-red-500/10 text-red-200"
            }`}
          >
            {roboflowMessage}
          </div>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          {[
            [1, "Upload"],
            [2, "Analyze"],
            [3, "Results"],
          ].map(([step, label]) => {
            const active = workflowStep >= step;
            return (
              <div key={label as string} className="relative flex flex-col items-center gap-2">
                {step !== 3 && <div className="absolute left-1/2 top-5 hidden h-[2px] w-full bg-white/10 sm:block" />}
                <div
                  className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                    active
                      ? "bg-primary text-[#001a41] glow-blue"
                      : "border border-white/15 bg-white/5 text-on-surface-variant"
                  }`}
                >
                  {step}
                </div>
                <div className={`text-[11px] uppercase tracking-[0.28em] ${active ? "text-primary" : "text-on-surface-variant"}`}>
                  {label}
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.8fr]">
          <div className="space-y-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.28em] text-on-surface-variant">Upload Workspace</div>
                  <h2 className="mt-2 text-2xl font-bold text-white">Drop an MRI scan to begin review</h2>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-on-surface-variant">
                    DICOM, JPEG, PNG, or WEBP files can be reviewed here. The UI keeps the
                    clinical flow focused: upload, inspect, analyze, and hand off to treatment.
                  </p>
                </div>
                <div className="hidden rounded-2xl border border-secondary/20 bg-secondary/10 px-4 py-3 text-right sm:block">
                  <div className="text-[11px] uppercase tracking-[0.24em] text-secondary">System Status</div>
                  <div className="mt-1 text-sm font-semibold text-white">{loading ? "Analyzing" : image ? "Ready" : "Awaiting file"}</div>
                </div>
              </div>

              <label className="group flex min-h-[320px] cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-white/12 bg-black/20 p-6 text-center transition hover:border-primary/50 hover:bg-white/[0.03]">
                <input type="file" onChange={handleUpload} accept="image/*" className="hidden" />
                {preview ? (
                  <div className="w-full max-w-2xl space-y-4">
                    <img
                      src={preview}
                      alt="MRI preview"
                      className="mx-auto max-h-[320px] w-full rounded-2xl border border-white/10 object-contain shadow-2xl"
                    />
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left">
                      <div className="text-[11px] uppercase tracking-[0.24em] text-on-surface-variant">Selected File</div>
                      <div className="mt-1 text-sm font-medium text-white">{image?.name}</div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-primary/12 text-4xl text-primary glow-blue">
                      ⤒
                    </div>
                    <div className="text-2xl font-semibold text-white">Select MRI Scan</div>
                    <p className="mt-2 text-sm text-on-surface-variant">DICOM, JPEG, PNG, or WEBP files</p>
                    <button
                      type="button"
                      className="secondary-button mt-6 rounded-xl px-5 py-3 text-sm font-semibold transition hover:scale-[1.01]"
                    >
                      Browse Files
                    </button>
                  </>
                )}
              </label>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-sm text-on-surface-variant">
                  Please ensure all patient PII is anonymized before starting analysis.
                </div>
                <button
                  onClick={sendToRoboflow}
                  disabled={!image || loading}
                  className="primary-button rounded-xl px-6 py-3 text-sm font-semibold transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Processing..." : "Analyze Image"}
                </button>
              </div>
            </div>

            {result?.error && (
              <div className="glass-panel rounded-2xl border border-red-400/20 bg-red-500/10 px-5 py-4 text-red-200">
                {result.error}
              </div>
            )}

            {percentBars && (
              <div className="glass-panel rounded-3xl p-6 sm:p-8">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.28em] text-primary">Analysis Review</div>
                    <h3 className="mt-2 text-xl font-bold text-white">Tumor classification confidence</h3>
                  </div>
                  {predicted && (
                    <button
                      onClick={() => onSelectTumor(predicted)}
                      className="secondary-button rounded-xl px-4 py-2 text-sm font-semibold transition hover:scale-[1.01]"
                    >
                      View Treatment Options →
                    </button>
                  )}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {percentBars.map((item) => {
                    const pct = Math.max(0, Math.min(100, item.value * 100));
                    return (
                      <div key={item.name} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                        <div className="mb-2 flex items-center justify-between text-sm text-white">
                          <span>{item.name}</span>
                          <span>{pct.toFixed(1)}%</span>
                        </div>
                        <div className="progress-track h-2 overflow-hidden rounded-full">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 0.7 }}
                            className={`h-full rounded-full ${item.name === "No Tumor" ? "bg-secondary" : "progress-fill"}`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {predicted && (
                  <div className="mt-6 rounded-2xl border border-secondary/20 bg-secondary/10 p-5">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-secondary">Most likely finding</div>
                    <div className="mt-2 text-2xl font-extrabold text-white">{predicted.toUpperCase()}</div>
                    <p className="mt-2 text-sm leading-6 text-on-surface-variant">
                      This result is presented as a review aid and should be interpreted by a
                      qualified clinician.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.28em] text-primary">Analysis Config</div>
                  <h3 className="mt-2 text-xl font-bold text-white">Workspace controls</h3>
                </div>
              </div>

              <div className="space-y-5">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                  <div className="text-[11px] uppercase tracking-[0.24em] text-on-surface-variant">Model</div>
                  <div className="mt-2 text-lg font-semibold text-white">Roboflow tumor classifier</div>
                  <p className="mt-1 text-xs leading-5 text-on-surface-variant">
                    Single-model workflow only. All detection comes from the Roboflow endpoint.
                  </p>
                </div>

                <label className="block space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-on-surface-variant">Confidence Threshold</span>
                    <span className="text-sm font-semibold text-primary">{confidenceThreshold}%</span>
                  </div>
                  <input
                    type="range"
                    min={70}
                    max={98}
                    value={confidenceThreshold}
                    onChange={(e) => setConfidenceThreshold(Number(e.target.value))}
                    className="w-full accent-primary"
                  />
                  <div className="flex justify-between text-[11px] uppercase tracking-[0.24em] text-on-surface-variant">
                    <span>Fast (70%)</span>
                    <span>Strict (98%)</span>
                  </div>
                </label>

                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                  <div>
                    <div className="text-sm font-medium text-white">Priority Queue</div>
                    <div className="text-xs text-on-surface-variant">Route urgent scans to the top of the review flow</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPriorityQueue((current) => !current)}
                    className={`relative h-7 w-14 rounded-full border transition ${priorityQueue ? "border-secondary/30 bg-secondary/20" : "border-white/10 bg-white/10"}`}
                  >
                    <span
                      className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${priorityQueue ? "left-8" : "left-1"}`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="stat-card rounded-2xl p-5">
                <div className="text-[11px] uppercase tracking-[0.24em] text-on-surface-variant">Model</div>
                <div className="mt-2 text-lg font-semibold text-white">Roboflow only</div>
              </div>
              <div className="stat-card rounded-2xl p-5">
                <div className="text-[11px] uppercase tracking-[0.24em] text-on-surface-variant">Confidence Threshold</div>
                <div className="mt-2 text-lg font-semibold text-white">{confidenceThreshold}%</div>
              </div>
              <div className="stat-card rounded-2xl p-5">
                <div className="text-[11px] uppercase tracking-[0.24em] text-on-surface-variant">Priority Queue</div>
                <div className="mt-2 text-lg font-semibold text-white">{priorityQueue ? "Enabled" : "Disabled"}</div>
              </div>
            </div>
          </div>
=======
  const getPercents = () => {
    if (!result?.predictions) return null;

    const preds = result.predictions;

    return [
      { name: "Glioma", value: preds.glioma.confidence },
      { name: "Meningioma", value: preds.meningioma.confidence },
      { name: "Pituitary", value: preds.pituitary.confidence },
      { name: "No Tumor", value: preds.notumor.confidence },
    ];
  };

  const percentBars = getPercents();
  
  // top predicted tumor — string
  const predicted = result?.predicted_classes?.[0] ?? null;

  return (
      <div className="relative min-h-screen overflow-hidden bg-[#0f172a] z-0 pt-24">

      {/* MAIN PANEL */}
      <div className="relative z-10 flex justify-center pt-28 px-6 pb-12">
        <div className="bg-white/10 backdrop-blur-xl p-10 rounded-2xl w-full max-w-3xl 
                        border border-white/20 shadow-2xl">

          <h1 className="text-4xl font-bold text-white mb-6 text-center">
            Brain Tumor Analysis
          </h1>

          {/* UPLOAD */}
          <input type="file" onChange={handleUpload} accept="image/*" className="w-full text-white mb-4" />

          {preview && (
            <img
              src={preview}
              alt="preview"
              className="w-64 mx-auto mt-4 rounded-lg border border-white/20 shadow-lg"
            />
          )}

          {/* ANALYZE BUTTON */}
          <button
            onClick={sendToRoboflow}
            disabled={!image || loading}
            className="mt-6 w-full py-3 bg-green-600 rounded-lg text-white font-semibold 
                       hover:bg-green-700 transition disabled:opacity-50"
          >
            {loading ? "Processing..." : "Analyze Image"}
          </button>

          {/* CONFIDENCE BARS */}
          {percentBars && (
            <div className="mt-10 bg-black/40 p-6 rounded-xl border border-white/10">
              <h2 className="text-xl text-white font-semibold mb-4 text-center">
                Tumor Classification Confidence
              </h2>

              {percentBars.map((item) => {
                const pct = (item.value * 100).toFixed(2);
                return (
                  <div key={item.name} className="mb-4">
                    <div className="flex justify-between text-white mb-1">
                      <span>{item.name}</span>
                      <span>{pct}%</span>
                    </div>

                    <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8 }}
                        className={`h-full rounded-full ${
                          item.name === "No Tumor"
                            ? "bg-green-400"
                            : "bg-blue-500"
                        }`}
                      />
                    </div>
                  </div>
                );
              })}

              {/* TREATMENT BUTTON */}
              {predicted && (
                <div className="mt-6 text-center">
                  <p className="text-white text-lg">
                    📌 <b>Most likely:</b> {predicted.toUpperCase()}
                  </p>

                  <button
                    onClick={() => onSelectTumor(predicted)}
                    className="mt-4 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                  >
                    View Treatment Options →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ERROR */}
          {result?.error && (
            <p className="text-red-400 mt-6 text-center">{result.error}</p>
          )}
>>>>>>> 99a0c5503410b717a6c07fb418df4dcdf3664da4
        </div>
      </div>
    </div>
  );
}
