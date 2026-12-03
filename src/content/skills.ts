export type SkillGroupId =
  | "languages"
  | "frontend"
  | "backend"
  | "database"
  | "ai"
  | "infrastructure"
  | "versionControl";

export type SkillGroup = {
  id: SkillGroupId;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    items: ["JavaScript", "TypeScript", "Python"],
  },
  {
    id: "frontend",
    items: ["HTML5", "CSS", "Sass", "React", "Angular"],
  },
  {
    id: "backend",
    items: ["Node.js", "Swagger / OpenAPI", "NestJS"],
  },
  {
    id: "database",
    items: ["SQL / PostgreSQL", "DynamoDB", "MongoDB"],
  },
  {
    id: "ai",
    items: [
      "AWS Bedrock",
      "RAG",
      "AI Agents",
      "MCP",
      "Whisper",
      "TTS",
      "AI SDLC",
    ],
  },
  {
    id: "infrastructure",
    items: ["AWS Cloud Services", "Terraform"],
  },
  {
    id: "versionControl",
    items: ["Git"],
  },
];
