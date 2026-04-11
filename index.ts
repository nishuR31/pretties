#!/usr/bin/env node

import makeFile from "./utils/makeFile";
import { validOptions } from "./utils/validOptions";
import { github, help, prettierrc, prettierignore, version } from "./utils/prettier";
import scriptFile from "./utils/scripts";

const index = async () => {
  let argsOptions = process.argv;
  const firstArg = process.argv0.split("\\");
  const env = firstArg[firstArg.length - 1].replace(".exe", "");

  argsOptions.splice(0, 2);
  if (argsOptions.length >= 2) return "\nPlease pass only one flag";
  let flag = argsOptions.toString();

  if (!validOptions.includes(flag)) {
    console.log(`\nInvalid flag passed.\nPlease check -h or --help flag for help`);
    return;
  }

  switch (flag) {
    case "-rc":
      return await makeFile("rc", prettierrc);
    case "-ig":
      return await makeFile("ig", prettierignore);
    case "-github":
    case "-git":
      return github;
    case "-all":
      return await Promise.all([makeFile("rc", prettierrc), makeFile("ig", prettierignore)]);
    case "--help":
    case "-h":
      return help;
    case "-v":
    case "--version":
      return version;
    case "-s":
    case "--script":
      return scriptFile(env);
    default:
      return `Invalid flag mode, try -h | --help`;
  }
};

const result = await index();
if (result !== undefined && result !== null) {
  console.log(result);
} else {
  console.log("Pretties: Operation completed.");
}
