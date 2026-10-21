import fs from "node:fs/promises";
import { filePath } from "./filePath";

export default async function makeFile(
  mode: string,
  data: string | Record<string, unknown>,
): Promise<string> {
  let path: string;
  try {
    path = filePath({ file: mode as "prettierrc" | "prettierignore" | "rc" | "ig" });
  } catch {
    return "Invalid file flag, valid file flags: prettierrc, prettierignore, rc, ig";
  }

  if (path.startsWith("Invalid file flag")) {
    return path;
  }

  try {
    const content = typeof data === "string" ? data : JSON.stringify(data, null, 2);
    await fs.writeFile(path, content + (typeof data === "string" ? "" : "\n"));
    return `File written to ${path}`;
  } catch (e) {
    console.error(e);
    return `Error: ${e}`;
  }
}
