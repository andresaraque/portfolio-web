"use client";

import { useEffect } from "react";

type CredlyBadgeProps = {
  badgeId: string;
};

export function CredlyBadge({ badgeId }: CredlyBadgeProps) {
  useEffect(() => {
    const existing = document.querySelector(
      'script[data-portfolio-credly="true"]',
    );
    if (existing) {
      return;
    }

    const script = document.createElement("script");
    script.src = "https://cdn.credly.com/assets/utilities/embed.js";
    script.async = true;
    script.dataset.portfolioCredly = "true";
    document.body.appendChild(script);
  }, []);

  return (
    <div
      data-iframe-width="220"
      data-iframe-height="220"
      data-share-badge-id={badgeId}
      data-share-badge-host="https://www.credly.com"
      className="min-h-[220px] min-w-[220px]"
    />
  );
}
