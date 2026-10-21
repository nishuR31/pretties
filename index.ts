#!/usr/bin/env node

import makeFile from "./utils/makeFile";
import { validOptions } from "./utils/validOptions";
import { github, help, prettierrc, prettierignore, version } from "./utils/prettier";
import scriptFile from "./utils/scripts";

const env = process.versions.bun ? "bun" : "node";

async function askConfirmation(question: string): Promise<string> {
  const readline = await import("node:readline");
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim().toLowerCase());
    });
  });
}


import { spawnSync } from "node:child_process";

function hasPrettier(): boolean {
  try {
    const raw = require("node:fs").readFileSync(`${process.cwd()}/package.json`, "utf-8");
    const data = JSON.parse(raw) as { dependencies?: Record<string, string>; devDependencies?: Record<string, string> };
    return Boolean(data.dependencies?.prettier || data.devDependencies?.prettier);
  } catch {
    return false;
  }
}

function ensurePrettier(): void {
  if (hasPrettier()) return;
  const pm = process.versions.bun ? "bun" : "npm";
  const args = pm === "bun" ? ["add", "-d", "prettier"] : ["install", "-D", "prettier"];
  spawnSync(pm, args, { stdio: "inherit", cwd: process.cwd() });
}

async function main(): Promise<string | undefined> {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    return help;
  }

  if (args.length > 1) {
    return "\nPlease pass only one flag";
  }

  const flag = args[0];

  if (!validOptions.includes(flag)) {
    return `\nInvalid flag passed.\nPlease check -h or --help flag for help`;
  }

  ensurePrettier();

  switch (flag) {
    case "-rc":
      return await makeFile("rc", prettierrc);
    case "-ig":
      return await makeFile("ig", prettierignore);
    case "-github":
    case "-git":
      return github;
    case "-all": {
      const files = await Promise.all([makeFile("rc", prettierrc), makeFile("ig", prettierignore)]);
      const answer = await askConfirmation("Add prettier scripts to package.json? (y/n) ");
      if (answer === "y" || answer === "yes") {
        const scriptResult = await scriptFile(env);
        return [...files, scriptResult].join("\n");
      }
      return files.join("\n");
    }
    case "--help":
    case "-h":
      return help;
    case "-v":
    case "--version":
      return version;
    case "-s":
    case "--script": {
      const answer = await askConfirmation("Add prettier scripts to package.json? (y/n) ");
      if (answer === "y" || answer === "yes") {
        return await scriptFile(env);
      }
      return "Skipped adding scripts.";
    }
    default:
      return `Invalid flag mode, try -h | --help`;
  }
}

const result = await main();
if (result !== undefined && result !== null) {
  console.log(result);
} else {
  console.log("Pretties: Operation completed.");
}
