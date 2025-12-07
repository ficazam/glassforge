import { TEMPLATE_METADATA, TemplateId } from "@/lib/templateData";
import {
  CryptoContent,
  FinanceContent,
  FitnessContent,
  WeatherContent,
} from "@/lib/templates";
import { motion } from "framer-motion";

export const GeneratedCard = ({
  templateId,
  prompt,
}: {
  templateId: TemplateId;
  prompt: string;
}) => {
  const meta = TEMPLATE_METADATA[templateId];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.97 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="w-full h-full flex items-center justify-center px-6"
    >
      <div className="w-full max-w-md rounded-3xl bg-black/80 border border-zinc-800/90 shadow-[0_28px_80px_rgba(0,0,0,0.9)] p-5 relative overflow-hidden">
        <div
          className={`pointer-events-none absolute -top-24 -right-16 h-44 w-44 rounded-full bg-linear-to-br ${meta.accentClass} opacity-40 blur-3xl`}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(250,250,249,0.16),transparent_55%)]" />

        <div className="relative flex items-center justify-between mb-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-zinc-500">
              {meta.label}
            </p>
            <p className="text-[11px] text-zinc-400 mt-1 max-w-xs">
              {meta.description}
            </p>
          </div>
          <div className="h-8 px-3 rounded-full bg-black/60 border border-zinc-700/80 flex items-center gap-1 text-[11px] text-zinc-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
            <span className="uppercase tracking-[0.18em] text-[10px]">
              Ready
            </span>
          </div>
        </div>

        <div className="relative mt-2">
          {templateId === "finance" && <FinanceContent />}
          {templateId === "weather" && <WeatherContent />}
          {templateId === "crypto" && <CryptoContent />}
          {templateId === "fitness" && <FitnessContent />}
        </div>

        {prompt && (
          <p className="relative mt-4 text-[10px] text-zinc-500 line-clamp-2">
            Prompt: <span className="text-zinc-200">{prompt}</span>
          </p>
        )}
      </div>
    </motion.div>
  );
};
