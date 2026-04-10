import { VERSION } from "../contants";

export const help = `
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

export const prettierrc = `{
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

export const prettierignore = `node_modules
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

export { GITHUB as github, VERSION as version } from "../contants";

export const script = {
  format: "prettier --write .",
  "format:check": "prettier --check .",
};
