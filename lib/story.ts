import fs from "node:fs";
import path from "node:path";

export type Story = {
  title: string;
  intro: string;
  fourthGeneration: string;
  cultivars: { label: string; text: string }[];
  closing: string;
};

/** Reads content/story.md (the client's copy) so components use it word for word. Server-only. */
export function getStory(): Story {
  const raw = fs.readFileSync(path.join(process.cwd(), "content", "story.md"), "utf8").replace(/\r\n/g, "\n");
  const [head, ...sections] = raw.split(/^## /m);
  const map: Record<string, string> = {};
  for (const s of sections) {
    const nl = s.indexOf("\n");
    map[s.slice(0, nl).trim().toLowerCase()] = s.slice(nl + 1).trim();
  }
  const cultivars = (map["cultivars"] ?? "")
    .split("\n")
    .filter((l) => l.startsWith("- "))
    .map((l) => {
      const t = l.slice(2);
      const i = t.indexOf(":");
      return { label: t.slice(0, i).trim(), text: t.slice(i + 1).trim() };
    });
  return {
    title: head.replace(/^# /, "").trim(),
    intro: map["intro"] ?? "",
    fourthGeneration: map["fourth generation"] ?? "",
    cultivars,
    closing: map["closing"] ?? "",
  };
}
