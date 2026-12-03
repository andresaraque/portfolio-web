import { Braces, Bug, CloudUpload, FileCheck, UserCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

type WorkflowStep = {
  key: "featureBug" | "developEnvironment" | "production" | "testingEnvironment";
  number: string;
  icons: ReactNode;
};

const iconClass = "workflow-card-icon";

const steps: WorkflowStep[] = [
  {
    key: "featureBug",
    number: "1",
    icons: (
      <>
        <Braces className={iconClass} aria-hidden />
        <Bug className={iconClass} aria-hidden />
      </>
    ),
  },
  {
    key: "developEnvironment",
    number: "2",
    icons: <CloudUpload className={iconClass} aria-hidden />,
  },
  {
    key: "production",
    number: "4",
    icons: <UserCheck className={iconClass} aria-hidden />,
  },
  {
    key: "testingEnvironment",
    number: "3",
    icons: <FileCheck className={iconClass} aria-hidden />,
  },
];

export function WorkflowGrid() {
  const t = useTranslations("about");

  return (
    <div className="workflow-grid">
      {steps.map((step) => (
        <article key={step.key} className="workflow-card">
          <span className="workflow-number">{step.number}</span>
          <div className="workflow-card-icons">{step.icons}</div>
          <p>{t(`workflow.${step.key}`)}</p>
        </article>
      ))}
      <p className="workflow-center">{t("workflow.ciCd")}</p>
    </div>
  );
}
