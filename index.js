#!/usr/bin/env node

// utils/makeFile.ts
import fs from "node:fs/promises";

// utils/filePath.ts
var ignores = new Set(["prettierignore", "ig"]);
var rcs = new Set(["prettierrc", "rc"]);
var filePath = ({ file }) => {
  let name = null;
  if (ignores.has(file)) {
    name = "ignore";
  } else if (rcs.has(file)) {
    name = "rc";
  } else {
    return "Invalid file flag, valid file flags: prettierrc, prettierignore, rc, ig";
  }
  return `${process.cwd()}/.prettier${name}`;
};

// utils/makeFile.ts
async function makeFile(mode, data) {
  try {
    let path = filePath({ file: mode });
    if (path.startsWith("Invalid file flag")) {
      return path;
    }
    if (typeof data === "string") {
      await fs.writeFile(path, data);
    } else {
      await fs.writeFile(path, JSON.stringify(data, null, 2));
    }
    return `File written to ${path}`;
  } catch (e) {
    console.log(e);
    return `Error: ${e}`;
  }
}

// utils/validOptions.ts
var validOptions = [
  "-rc",
  "-git",
  "-ig",
  "-all",
  "--help",
  "-h",
  "-v",
  "--version",
  "--script"
];

// contants.ts
var VERSION = "1.0.0";
var GITHUB = "https://github.com/nishur31/pretties";

// utils/prettier.ts
var help = `
This is Pretties - a Prettier generator
Ver: ${VERSION}
Usage:
npx|bun pretties [option]
-rc                  generates .prettierrc
-git                 shows up project repo
-ig                  generates .prettierignore
-all                 generates both .prettierrc and .prettierignore
--help -h            displays this help
-v --version         shows version
--script             adds scripts for prettier
`;
var prettierrc = `{
  "semi": true,
  "singleQuote": false,
  "jsxSingleQuote": false,
  "trailingComma": "all",
  "tabWidth": 2,
  "useTabs": false,
  "printWidth": 100,
  "arrowParens": "always",
  "endOfLine": "lf",
  "bracketSpacing": true,
  "proseWrap": "preserve",
  "quoteProps": "as-needed",
  "htmlWhitespaceSensitivity": "css",
  "embeddedLanguageFormatting": "auto",
  // "requirePragma": false, // rarely needed, uncomment to require pragma at top of files
  // "insertPragma": false, // rarely needed, uncomment to insert pragma at top of files
  // "vueIndentScriptAndStyle": false, // rarely needed, for Vue projects
  // "rangeStart": 0, // rarely needed, uncomment to format only part of a file
  // "rangeEnd": null, // rarely needed, uncomment to format only part of a file
}`;
var prettierignore = `node_modules
  # Dependency directories
  node_modules
  dist
  build
  coverage
  .next
  out
  tmp
  temp
  
  # Logs
  *.log
  npm-debug.log*
  yarn-debug.log*
  pnpm-debug.log*
  
  # Lock files
  package-lock.json
  yarn.lock
  pnpm-lock.yaml
  
  # Environment files
  .env
  .env.local
  .env.*.local
  
  # Miscellaneous
  .DS_Store
  *.tsbuildinfo
  *.swp
  *.swo
  
  # OS generated files
  Thumbs.db
  ehthumbs.db
  Icon?
  .Spotlight-V100
  .Trashes
  
  # IDEs and editors
  .vscode
  .idea
  .history
  .cache
  
  # Uncomment for monorepo setups
  # packages/*/dist
  # apps/*/build
  
  # Uncomment to ignore all test files
  # **/*.test.js
  # **/*.spec.ts
  # **/__snapshots__/
  # **/__tests__/
  
  # Uncomment for rarely used patterns
  # .eslintcache
  # .nyc_output
  # .sass-cache
  # .cache-loader
  # jspm_packages/
  # typings/
  # bower_components/
  # .pnp
  # .pnp.js
  # .yarn-integrity
  # .yarn-metadata.json
  # .yarnclean
  # .yarnrc.yml
  # .yarn/
`;
var script = {
  format: "prettier --write .",
  "format:check": "prettier --check ."
};

// utils/scripts.ts
import fs2 from "node:fs/promises";
async function scriptFile() {
  try {
    let path = process.cwd() + "/package.json";
    let exists = await fs2.readFile(path, "utf-8");
    let data = JSON.parse(exists);
    let scripts = data.scripts;
    data.scripts = { ...scripts, ...script };
    fs2.writeFile(path, JSON.stringify(data, null, 2));
    return `Added required scripts`;
  } catch (e) {
    return `Error: ${e}`;
  }
}

// index.ts
var index = async () => {
  let argsOptions = process.argv;
  argsOptions.splice(0, 2);
  if (argsOptions.length >= 2)
    return `
Please pass only one flag`;
  let flag = argsOptions.toString();
  if (!validOptions.includes(flag)) {
    console.log(`
Invalid flag passed.
Please check -h or --help flag for help`);
    return;
  }
  switch (flag) {
    case "-rc":
      return await makeFile("rc", prettierrc);
    case "-ig":
      return await makeFile("ig", prettierignore);
    case "-git":
      return GITHUB;
    case "-all":
      return await Promise.all([
        makeFile("rc", prettierrc),
        makeFile("ig", prettierignore)
      ]);
    case "--help":
    case "-h":
      return help;
    case "-v":
    case "--version":
      return VERSION;
    case "--script":
      return scriptFile();
    default:
      return `Invalid flag mode, try -h | --help`;
  }
};
var result = await index();
if (result !== undefined && result !== null) {
  console.log(result);
} else {
  console.log("Pretties: Operation completed.");
}
