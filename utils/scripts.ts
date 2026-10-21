import fs from "node:fs/promises";
import { script } from "./prettier";

export default async function scriptFile(env: string): Promise<string> {
  try {
    const path = `${process.cwd()}/package.json`;
    const exists = await fs.readFile(path, "utf-8");
    const data = JSON.parse(exists) as { scripts?: Record<string, string> };
    const scripts = data.scripts ?? {};
    const prettierScripts = script(env);
    data.scripts = { ...scripts, ...prettierScripts };
    await fs.writeFile(path, JSON.stringify(data, null, 2) + "\n");
    return `Added required scripts for ${env}`;
  } catch (e) {
    return `Error: ${e}`;
  }
}
