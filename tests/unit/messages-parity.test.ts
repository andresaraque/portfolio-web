import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

function collectKeys(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return [prefix];
  }

  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(
      ([key, nested]) => {
        const next = prefix ? `${prefix}.${key}` : key;
        return collectKeys(nested, next);
      },
    );
  }

  return [prefix];
}

function loadMessages(locale: "en" | "es") {
  const filePath = path.join(process.cwd(), "messages", `${locale}.json`);
  return JSON.parse(readFileSync(filePath, "utf8")) as Record<string, unknown>;
}

describe("messages parity", () => {
  it("keeps the same key tree for en and es", () => {
    const enKeys = collectKeys(loadMessages("en")).sort();
    const esKeys = collectKeys(loadMessages("es")).sort();

    expect(esKeys).toEqual(enKeys);
  });
});
