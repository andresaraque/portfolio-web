import {
  Braces,
  ClipboardList,
  FileCheck,
  PenTool,
  Rocket,
  Wrench,
} from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

type WorkflowStep = {
  key: "plan" | "design" | "build" | "test" | "deploy" | "maintain";
  number: string;
  icon: ReactNode;
};

const iconClass = "workflow-card-icon";

const steps: WorkflowStep[] = [
  {
    key: "plan",
    number: "1",
    icon: <ClipboardList className={iconClass} aria-hidden />,
  },
  {
    key: "design",
    number: "2",
    icon: <PenTool className={iconClass} aria-hidden />,
  },
  {
    key: "build",
    number: "3",
    icon: <Braces className={iconClass} aria-hidden />,
  },
  {
    key: "test",
    number: "4",
    icon: <FileCheck className={iconClass} aria-hidden />,
  },
  {
    key: "deploy",
    number: "5",
    icon: <Rocket className={iconClass} aria-hidden />,
  },
  {
    key: "maintain",
    number: "6",
    icon: <Wrench className={iconClass} aria-hidden />,
  },
];

export function WorkflowGrid() {
  const t = useTranslations("about");

  return (
    <div className="workflow-grid">
      {steps.map((step) => (
        <article key={step.key} className="workflow-card">
          <span className="workflow-number">{step.number}</span>
          <div className="workflow-card-inner">
            <div className="workflow-card-icons">{step.icon}</div>
            <p>{t(`workflow.${step.key}`)}</p>
          </div>
        </article>
      ))}
      <p className="workflow-center">{t("workflow.center")}</p>
    </div>
  );
}
