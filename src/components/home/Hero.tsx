"use client";

import Image from "next/image";
import { Mail, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  const t = useTranslations("hero");
  const messages = [t("description"), t("message1"), t("message2")];
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      return;
    }

    const interval = window.setInterval(() => {
      setVisible(false);
      window.setTimeout(() => {
        setIndex((current) => (current + 1) % messages.length);
        setVisible(true);
      }, 250);
    }, 3200);

    return () => window.clearInterval(interval);
  }, [messages.length]);

  return (
    <section className="pb-[var(--section-space)] pt-10 sm:pt-16">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="animate-fade-up">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            {t("greeting")}
          </p>
          <h1 className="bg-gradient-to-r from-fg to-accent bg-clip-text font-display text-4xl font-semibold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
            {t("title")}
          </h1>
          <p
            className={`mt-5 min-h-[3.5rem] max-w-xl text-lg leading-relaxed text-muted transition-opacity duration-300 ${
              visible ? "opacity-100" : "opacity-0"
            }`}
          >
            {messages[index]}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={siteConfig.whatsappUrl} external variant="primary">
              <MessageCircle className="h-4 w-4" aria-hidden />
              {t("cta.whatsapp")}
            </Button>
            <Button href={siteConfig.emailUrl} external variant="secondary">
              <Mail className="h-4 w-4" aria-hidden />
              {t("cta.email")}
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-up lg:max-w-none">
          <div className="absolute -inset-4 rounded-[2rem] bg-accent-soft blur-2xl" />
          <div className="portrait-backdrop relative overflow-hidden rounded-[2rem] shadow-xl dark:border dark:border-border">
            <Image
              src={siteConfig.portrait}
              alt={t("imageAlt")}
              width={720}
              height={900}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
