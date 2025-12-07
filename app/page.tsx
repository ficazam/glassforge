"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { inferTemplateFromPrompt, TemplateId } from "./lib/templateData";
import { CardPreview } from "./components/CardPreview.component";

export default function GlassForgePage() {
  const [prompt, setPrompt] = useState("");
  const [activePrompt, setActivePrompt] = useState("");
  const [templateId, setTemplateId] = useState<TemplateId | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);

    const inferred = inferTemplateFromPrompt(prompt);
    setTimeout(() => {
      setTemplateId(inferred);
      setActivePrompt(prompt);
      setIsGenerating(false);
    }, 260);
  };

  const handleQuickPrompt = (value: string) => {
    setPrompt(value);
  };

  return (
    <main className="min-h-dvh flex justify-center items-start px-4 pt-8 pb-12">
      {" "}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-4xl w-full rounded-3xl bg-black/40 border border-zinc-800/80 backdrop-blur-3xl p-6 md:p-8 shadow-[0_0_40px_rgba(245,212,143,0.32)] relative overflow-hidden"
      >
        <div className="pointer-events-none absolute -top-32 -right-24 h-64 w-64 rounded-full bg-linear-to-br from-[#A5791F] via-[#E8C06B] to-[#F5D48F] opacity-25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-64 w-64 rounded-full bg-linear-to-br from-[#F59E0B] via-[#F5D48F] to-[#4ADE80] opacity-20 blur-3xl" />

        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-zinc-400">
              GlassForge
            </p>
            <h1 className="display-font text-3xl md:text-[2.2rem] font-semibold mt-1 tracking-[0.04em] text-zinc-50">
              Black card-grade UI card generator.
            </h1>
            <p className="mt-2 text-sm text-zinc-300/85 max-w-lg">
              Type a prompt, get a glassmorphism card. AI-inspired, but fully
              client-side to keep latency and costs near zero. Optional OpenAI
              wiring is documented in the codebase.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-zinc-400">
            <span className="inline-flex h-7 items-center gap-1 rounded-full border border-zinc-700/80 bg-zinc-900/80 px-3 backdrop-blur-xl">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
              <span className="uppercase tracking-[0.18em]">Live demo</span>
            </span>
          </div>
        </div>

        <div className="relative mt-2">
          <label className="block text-[11px] uppercase tracking-[0.22em] text-zinc-500 mb-2">
            Describe your card
          </label>
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={3}
              placeholder='e.g. "A finance performance card with monthly revenue and growth compared to last month."'
              className="w-full rounded-2xl bg-black/70 border border-zinc-800 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#E8C06B]/70 focus:border-[#E8C06B]/70 transition resize-none"
            />
            <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/5" />
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            {[
              "A finance card with MRR and month-over-month growth.",
              "A weather snapshot for today's conditions.",
              "A crypto tracker for Bitcoin with 24h change.",
              "A fitness card showing calories, streak, and steps.",
            ].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleQuickPrompt(q)}
                className="text-[10px] rounded-full border border-zinc-700/80 bg-black/30 px-3 py-1 text-zinc-300 hover:border-[#F5D48F]/70 hover:text-[#F5D48F] hover:bg-black/60 transition"
              >
                {q}
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#A5791F] via-[#E8C06B] to-[#F5D48F] px-5 py-2.5 text-sm font-medium text-black shadow-[0_0_18px_rgba(229,200,130,0.45)] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <span className="h-3 w-3 rounded-full border-2 border-black/40 border-t-transparent animate-spin" />
                  Generating…
                </>
              ) : (
                <>
                  <span>Generate card</span>
                  <span className="text-base">✦</span>
                </>
              )}
            </button>
            <p className="hidden md:block text-[11px] text-zinc-500 max-w-xs text-right">
              Default mode uses a lightweight keyword classifier locally. The
              codebase includes a commented OpenAI integration path for a true
              model-backed version.
            </p>
          </div>
        </div>

        <CardPreview templateId={templateId} prompt={activePrompt} />
      </motion.div>
    </main>
  );
}
