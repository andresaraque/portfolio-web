export type EducationId = "aws" | "diploma" | "icagile";

export type EducationItem = {
  id: EducationId;
  image?: string;
  credlyBadgeId?: string;
  skillCount: number;
};

export const educationItems: EducationItem[] = [
  {
    id: "aws",
    credlyBadgeId: "555150fb-e1a5-4329-beba-289f7959f08e",
    skillCount: 3,
  },
  {
    id: "diploma",
    image: "/diploma-software-architecture.png",
    skillCount: 4,
  },
  {
    id: "icagile",
    image: "/icagile-certification.png",
    skillCount: 3,
  },
];
