export type TemplateId = "finance" | "weather" | "crypto" | "fitness";

export interface TemplateMeta {
  id: TemplateId;
  label: string;
  description: string;
  accentClass: string;
}

export const TEMPLATE_METADATA: Record<TemplateId, TemplateMeta> = {
  finance: {
    id: "finance",
    label: "Finance Performance",
    description: "Revenue, growth, and comparison vs last period.",
    accentClass: "from-[#A5791F] via-[#E8C06B] to-[#F5D48F]",
  },
  weather: {
    id: "weather",
    label: "Weather Snapshot",
    description: "Current conditions with high / low and city.",
    accentClass: "from-[#F5D48F] via-[#FBBF24] to-[#4ADE80]",
  },
  crypto: {
    id: "crypto",
    label: "Crypto Tracker",
    description: "Price, 24h delta, and market sentiment.",
    accentClass: "from-[#8B5CF6] via-[#F5D48F] to-[#FB7185]",
  },
  fitness: {
    id: "fitness",
    label: "Fitness Progress",
    description: "Calories, workout streak, and daily goal.",
    accentClass: "from-[#22C55E] via-[#E8C06B] to-[#FBBF24]",
  },
};

export const inferTemplateFromPrompt = (prompt: string): TemplateId => {
  const text = prompt.toLowerCase();

  if (
    text.includes("finance") ||
    text.includes("revenue") ||
    text.includes("saas")
  ) {
    return "finance";
  }
  if (
    text.includes("weather") ||
    text.includes("temperature") ||
    text.includes("forecast")
  ) {
    return "weather";
  }
  if (
    text.includes("crypto") ||
    text.includes("bitcoin") ||
    text.includes("eth")
  ) {
    return "crypto";
  }
  if (
    text.includes("fitness") ||
    text.includes("workout") ||
    text.includes("gym") ||
    text.includes("health")
  ) {
    return "fitness";
  }

  return "finance";
};
