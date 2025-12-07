"use client";

import { AnimatePresence, motion } from "framer-motion";
import { TEMPLATE_METADATA, TemplateId } from "@/lib/templateData";
import { GeneratedCard } from "./GeneratedCard.component";

interface CardPreviewProps {
  templateId: TemplateId | null;
  prompt: string;
}

export const CardPreview = ({ templateId, prompt }: CardPreviewProps) => (
  <div className="mt-7 relative">
    <div className="flex items-center justify-between mb-2">
      <p className="text-[11px] uppercase tracking-[0.22em] text-zinc-500">
        Generated card
      </p>
      {templateId && (
        <span className="text-[10px] text-zinc-500">
          Template:{" "}
          <span className="text-[#F5D48F]">
            {TEMPLATE_METADATA[templateId].label}
          </span>
        </span>
      )}
    </div>

    <div className="h-[300px] rounded-3xl bg-black/40 border border-zinc-800/90 backdrop-blur-2xl flex items-center justify-center overflow-hidden relative">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(250,250,249,0.12),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 border border-white/5 rounded-3xl" />

      <AnimatePresence mode="wait">
        {!templateId ? (
          <motion.p
            key="placeholder"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 0.8, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="relative text-[11px] text-zinc-400 text-center px-8"
          >
            Describe a card and press{" "}
            <span className="font-semibold text-zinc-100">Generate</span>.
            <br />
            GlassForge will render a black-and-gold glassmorphism UI card using
            that prompt as guidance.
          </motion.p>
        ) : (
          <GeneratedCard
            key={templateId + (prompt || "")}
            templateId={templateId}
            prompt={prompt}
          />
        )}
      </AnimatePresence>
    </div>
  </div>
);
