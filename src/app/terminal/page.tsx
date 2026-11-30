import type { Metadata } from "next";
import { hasResume } from "@/lib/resume";
import { Terminal } from "./terminal";

export const metadata: Metadata = {
  title: "Terminal",
  description: "A tiny shell for browsing Samyak Jain's projects. Type `help`.",
  alternates: { canonical: "/terminal" },
};

export default function TerminalPage() {
  return <Terminal hasResume={hasResume()} />;
}
