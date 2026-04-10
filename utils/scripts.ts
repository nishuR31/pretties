import fs from "node:fs/promises";
import { script } from "./prettier";

export default async function scriptFile() {
  try {
    let path = process.cwd() + "/package.json";
    let exists = await fs.readFile(path, "utf-8");
    let data = JSON.parse(exists);
    let scripts = data.scripts;
    data.scripts = { ...scripts, ...script };
    fs.writeFile(path, JSON.stringify(data, null, 2));
    return `Added required scripts`;
  } catch (e) {
    return `Error: ${e}`;
  }
}

console.log(await scriptFile());
