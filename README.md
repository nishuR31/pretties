# Pretties

![npm](https://img.shields.io/npm/v/pretties?style=flat-square)
![license](https://img.shields.io/github/license/nishur31/pretties?style=flat-square)
![issues](https://img.shields.io/github/issues/nishur31/pretties?style=flat-square)
![build](https://img.shields.io/github/actions/workflow/status/nishur31/pretties/ci.yml?branch=main&style=flat-square)

> Effortlessly generate professional `.prettierrc` and `.prettierignore` files for your project with a single command.

## Installation

You can use Pretties directly with npx or bun, or install globally:

```sh
npx pretties --help
# or
bunx pretties --help
# or
npm install -g pretties
pretties --help
```

## Usage

Generate a Prettier config or ignore file in your project root:

```sh
# Generate .prettierrc
pretties -rc

# Generate .prettierignore
pretties -ig

# Generate both files
pretties -all

# Show help
pretties --help

# Show version
pretties -v
```

## Options

| Flag              | Description                                       |
| ----------------- | ------------------------------------------------- |
| `-rc`             | Generates `.prettierrc`                           |
| `-ig`             | Generates `.prettierignore`                       |
| `-all`            | Generates both config and ignore files            |
| `-git`            | Shows the project GitHub repo                     |
| `--help`, `-h`    | Displays help message                             |
| `-v`, `--version` | Shows version info                                |
| `--script`        | Adds recommended Prettier scripts to package.json |

## Generated .prettierrc Example

```jsonc
{
  "semi": true,
  "singleQuote": true,
  "jsxSingleQuote": false,
  "trailingComma": "all",
  "tabWidth": 2,
  "useTabs": false,
  "printWidth": 80,
  "arrowParens": "always",
  "endOfLine": "lf",
  // "proseWrap": "always", // rarely needed, uncomment if you want to wrap markdown text
  // "embeddedLanguageFormatting": "off", // rarely needed, disables formatting for embedded code
  // "bracketSpacing": false, // disables spaces between brackets
}
```

## Generated .prettierignore Example

```ini
node_modules
dist
build
coverage
.next
out

# logs
*.log
npm-debug.log*
yarn-debug.log*
pnpm-debug.log*

# lock files
package-lock.json
yarn.lock
pnpm-lock.yaml

# environment
.env
.env.local
.env.*.local

# misc
.DS_Store
*.tsbuildinfo

# Uncomment for monorepo setups
# packages/*/dist
# apps/*/build

# Uncomment to ignore all test files
# **/*.test.js
# **/*.spec.ts
```

## Scripts

Add these to your `package.json` for easy formatting:

```json
{
  "scripts": {
    "format": "prettier --write .",
    "format:check": "prettier --check ."
  }
}
```

## License

ISC © nishur31
