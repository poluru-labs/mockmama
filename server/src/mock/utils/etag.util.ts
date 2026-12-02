import { createHash } from "node:crypto";

export function weakEtag(payload: unknown): string {
  const body = typeof payload === "string" ? payload : JSON.stringify(payload);
  const hash = createHash("sha256").update(body).digest("hex").slice(0, 16);
  return `W/"${hash}"`;
}