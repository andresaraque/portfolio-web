export type ProjectCategory = "frontend" | "backend";

export type ProjectSlug = "loan" | "otp" | "rates" | "emma";

export type ProjectLink = {
  type: "visit" | "telegram" | "site";
  href: string;
  labelKey?: "visit" | "tryBot" | "visitSite";
  tooltipKey?: string;
};

export type ProjectGalleryItem = {
  src: string;
  altKey: string;
  width: number;
  height: number;
};

export type Project = {
  id: ProjectSlug;
  slug: ProjectSlug;
  legacyPath: string;
  categories: ProjectCategory[];
  image: string;
  companyKey: string;
  links: ProjectLink[];
  tech: string[];
  awsServices: string[];
  architectureImage?: string;
  gallery?: ProjectGalleryItem[];
  /** Renders the narrative case-study layout instead of the default detail page. */
  caseStudy?: boolean;
  /** Number of responsibility/feature bullets under project.{slug}.* */
  featureCount: number;
  descriptionKeys: string[];
};

export const projects: Project[] = [
  {
    id: "emma",
    slug: "emma",
    legacyPath: "pj4.html",
    categories: ["frontend", "backend"],
    image: "/port4.jpg",
    companyKey: "emma",
    links: [
      {
        type: "telegram",
        href: "https://t.me/lingomate_emma_dev_bot?start=webpage",
        labelKey: "tryBot",
      },
      {
        type: "site",
        href: "https://www.lingomateapp.com/",
        labelKey: "visitSite",
      },
    ],
    tech: [
      "TypeScript",
      "Node.js 22",
      "React 19",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "Telegram Bot API",
      "Telegram Mini Apps",
      "AWS CDK",
      "OpenAI (Whisper, TTS, images)",
      "Vitest",
    ],
    awsServices: [
      "Amazon Bedrock (Claude Haiku 4.5, Nova Pro)",
      "Step Functions",
      "Lambda",
      "DynamoDB",
      "API Gateway",
      "SQS",
      "EventBridge",
      "S3",
      "CloudFront",
      "Secrets Manager",
    ],
    gallery: [
      {
        src: "/images/emma/review-front.webp",
        altKey: "0",
        width: 780,
        height: 1688,
      },
      {
        src: "/images/emma/review-back.webp",
        altKey: "1",
        width: 780,
        height: 1688,
      },
      {
        src: "/images/emma/saved.webp",
        altKey: "2",
        width: 780,
        height: 1688,
      },
      {
        src: "/images/emma/profile.webp",
        altKey: "3",
        width: 780,
        height: 1688,
      },
      {
        src: "/images/emma/settings.webp",
        altKey: "4",
        width: 780,
        height: 1688,
      },
    ],
    architectureImage: "/images/emma/architecture.webp",
    caseStudy: true,
    featureCount: 6,
    descriptionKeys: ["summary"],
  },
  {
    id: "loan",
    slug: "loan",
    legacyPath: "pj1.html",
    categories: ["frontend"],
    image: "/port1.png",
    companyKey: "loan",
    links: [
      {
        type: "visit",
        href: "https://www.bancodeoccidente.com.co/libre-inversion-autogestion-flujo-corto/",
        labelKey: "visit",
      },
    ],
    tech: ["React", "TypeScript", "Node.js", "Webpack", "AWS", "Terraform"],
    awsServices: ["S3", "Lambda@Edge"],
    featureCount: 2,
    descriptionKeys: ["description"],
  },
  {
    id: "otp",
    slug: "otp",
    legacyPath: "pj2.html",
    categories: ["frontend", "backend"],
    image: "/port2.png",
    companyKey: "otp",
    links: [
      {
        type: "visit",
        href: "https://www.bancodeoccidente.com.co/libre-inversion-autogestion-flujo-corto/",
        labelKey: "visit",
        tooltipKey: "tooltip",
      },
    ],
    tech: [
      "AWS",
      "Node.js",
      "TypeScript",
      "React",
      "Webpack Module Federation",
    ],
    awsServices: [
      "API Gateway",
      "Lambda",
      "SQS",
      "CloudWatch",
      "Step Functions",
      "ElastiCache",
      "Secrets Manager",
      "EventBridge",
    ],
    architectureImage: "/pj2-detail.png",
    featureCount: 0,
    descriptionKeys: ["description", "integration"],
  },
  {
    id: "rates",
    slug: "rates",
    legacyPath: "pj3.html",
    categories: ["backend"],
    image: "/port3.png",
    companyKey: "rates",
    links: [],
    tech: [
      "Python",
      "TypeScript",
      "Node.js",
      "Swagger / OpenAPI",
      "AWS",
      "Terraform",
    ],
    awsServices: [
      "S3",
      "Lambda",
      "SQS",
      "SNS",
      "DynamoDB",
      "API Gateway",
      "CloudWatch",
      "Step Functions",
    ],
    featureCount: 0,
    descriptionKeys: ["description1", "description2", "description3"],
  },
];

export const projectSlugs = projects.map((project) => project.slug);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const legacyProjectRedirects: Record<string, ProjectSlug> = {
  "pj1.html": "loan",
  "pj2.html": "otp",
  "pj3.html": "rates",
  "pj4.html": "emma",
};
