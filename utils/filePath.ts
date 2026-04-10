export type fileType = "prettierrc" | "prettierignore" | "rc" | "ig";

const ignores = new Set(["prettierignore", "ig"]);
const rcs = new Set(["prettierrc", "rc"]);

export const filePath = ({ file }: { file: fileType }): string => {
  let name: string | null = null;
  if (ignores.has(file)) {
    name = "ignore";
  } else if (rcs.has(file)) {
    name = "rc";
  } else {
    return "Invalid file flag, valid file flags: prettierrc, prettierignore, rc, ig";
  }
  return `${process.cwd()}/.prettier${name}`;
};
