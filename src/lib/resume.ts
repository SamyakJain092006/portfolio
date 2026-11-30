import { existsSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/content";

/** True once the resume PDF has been dropped into /public. Evaluated at build time. */
export function hasResume(): boolean {
  return existsSync(join(process.cwd(), "public", site.resume));
}
