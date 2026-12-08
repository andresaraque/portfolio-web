import {
  AudioLines,
  Bot,
  Cloud,
  Database,
  Mic,
  Waypoints,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";
import { skillBrandIcons } from "@/components/home/skill-brand-icons";

function BedrockIcon({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      style={style}
      fill="currentColor"
      aria-hidden
    >
      <path fillRule="evenodd" d="M8.67 0.67L3.57 3.64L3.43 3.93L3.43 7.75L1.24 8.96L0.6 9.59L0.6 14.55L3.43 16.39L3.43 20.07L3.57 20.36L3.93 20.71L8.03 23.12L8.6 23.4L9.03 23.4L12.78 22.05L12.78 17.1L12.99 16.89L15.75 16.96L15.75 18.51L15.26 18.73L14.48 19.79L14.48 20.5L15.26 21.56L16.11 21.84L16.67 21.7L17.59 20.92L17.74 19.79L17.45 19.22L16.46 18.51L16.46 16.25L12.99 16.18L12.78 15.97L12.78 14.27L12.99 14.05L17.95 14.05L18.73 15.12L18.59 16.67L19.22 17.45L19.79 17.74L20.5 17.74L21.06 17.45L21.7 16.67L21.56 15.26L20.5 14.48L19.93 14.48L19.36 14.76L18.37 13.35L12.99 13.35L12.78 13.13L12.78 11.43L12.99 11.22L20.21 11.22L20.43 11.72L20.92 12.21L21.49 12.5L22.05 12.5L23.12 11.86L23.4 11.29L23.4 10.44L23.12 9.88L22.2 9.24L21.35 9.24L20.78 9.52L20.21 10.37L12.85 10.37L12.85 8.39L17.38 8.39L17.74 8.03L17.74 5.49L18.23 5.27L18.73 4.78L18.87 3.36L18.09 2.44L17.66 2.3L16.53 2.44L15.75 3.36L15.75 4.35L16.04 4.92L16.89 5.49L16.81 7.54L12.85 7.54L12.78 2.09L12.28 1.73L8.88 0.6L8.67 0.67ZM8.81 1.52L7.11 2.51L7.04 6.26L6.41 6.19L6.34 2.87L4.28 4.21L4.28 7.61L6.62 9.1L6.9 9.1L8.81 7.75L8.81 5.2L9.66 5.2L9.66 8.03L7.11 9.88L7.11 11.29L8.96 12.57L8.67 13.13L8.03 12.92L6.76 12.07L5.77 12.78L4.92 13.06L4.57 12.57L6.41 11.29L6.41 9.88L3.93 8.39L1.45 9.88L1.52 11.36L3.64 10.09L4.14 10.73L1.45 12.28L1.45 14.27L3.79 15.61L4.07 15.61L6.05 14.2L6.55 14.69L6.48 14.9L4.28 16.39L4.28 19.93L6.76 21.42L9.59 19.58L9.88 19.58L10.23 20.07L10.02 20.28L7.54 21.77L8.6 22.55L9.17 22.55L12.07 21.49L12.07 15.26L11.72 15.33L6.76 18.44L6.41 18.23L6.26 17.81L12.07 14.27L12.07 2.51L9.03 1.45L8.81 1.52ZM17.17 3.08L16.6 3.5L16.46 4.07L16.96 4.71L17.66 4.71L18.16 4.21L18.16 3.64L17.81 3.15L17.17 3.08ZM21.56 10.02L22.2 10.09L22.69 10.73L22.55 11.29L22.05 11.65L21.49 11.65L20.99 11.15L20.99 10.58L21.56 10.02ZM19.72 15.4L20.5 15.33L20.85 15.54L20.99 16.39L20.78 16.74L19.79 16.89L19.43 16.53L19.29 15.97L19.72 15.4ZM15.89 19.36L16.25 19.29L16.89 19.79L16.89 20.5L16.39 20.99L15.82 20.99L15.33 20.5L15.33 19.79L15.89 19.36Z" />
    </svg>
  );
}

const conceptIcons: Record<string, LucideIcon> = {
  RAG: Waypoints,
  "AI Agents": Bot,
  Whisper: Mic,
  TTS: AudioLines,
  "AI SDLC": Workflow,
  "AWS Cloud Services": Cloud,
  DynamoDB: Database,
};

/** Icons that have no single brand mark, colored so they stay readable in both themes. */
const conceptColors: Record<string, string> = {
  "AWS Bedrock": "#49A08A",
  "AWS Cloud Services": "#FF9900",
  RAG: "#2563EB",
  "AI Agents": "#7C3AED",
  MCP: "#0891B2",
  Whisper: "#059669",
  TTS: "#DB2777",
  "AI SDLC": "#D97706",
  DynamoDB: "#4053D6",
};

const iconClassName = "h-3.5 w-3.5 shrink-0";

export function SkillIcon({ name }: { name: string }) {
  const color = conceptColors[name];
  const brand = skillBrandIcons[name];

  if (brand) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={iconClassName}
        style={color ? { color } : undefined}
        aria-hidden
      >
        <path d={brand.path} fill={brand.fill} />
      </svg>
    );
  }

  if (name === "AWS Bedrock") {
    return (
      <BedrockIcon
        className={iconClassName}
        style={color ? { color } : undefined}
      />
    );
  }

  const ConceptIcon = conceptIcons[name];

  if (!ConceptIcon) {
    return null;
  }

  return (
    <ConceptIcon
      className={iconClassName}
      style={color ? { color } : undefined}
      aria-hidden
    />
  );
}
