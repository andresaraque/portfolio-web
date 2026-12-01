export type ProjectCategory = "frontend" | "backend";

export type ProjectSlug = "loan" | "otp" | "rates" | "emma";

export type ProjectLink = {
  type: "visit" | "telegram" | "site";
  href: string;
  labelKey?: "visit" | "tryBot" | "visitSite";
  tooltipKey?: string;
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
  /** Number of responsibility/feature bullets under project.{slug}.* */
  featureCount: number;
  descriptionKeys: string[];
};

export const projects: Project[] = [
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
  {
    id: "emma",
    slug: "emma",
    legacyPath: "pj4.html",
    categories: ["backend"],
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
    tech: ["TypeScript", "Node.js", "Telegram Bot API", "AWS CDK"],
    awsServices: [
      "Amazon Bedrock (Nova)",
      "Step Functions",
      "Lambda",
      "DynamoDB",
      "API Gateway",
      "Transcribe",
      "Polly",
      "EventBridge",
      "Secrets Manager",
      "S3",
    ],
    featureCount: 6,
    descriptionKeys: ["description"],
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
