import fs from "node:fs/promises";
import { script } from "./prettier";



export default async function scriptFile(env:string) {
  try {
    let path = process.cwd() + "/package.json";
    let exists = await fs.readFile(path, "utf-8");
    let data = JSON.parse(exists);
    let scripts = data.scripts;
    let prettierScripts=JSON.parse(JSON.stringify(script(env)));
    data.scripts = { ...scripts, ...prettierScripts };
    fs.writeFile(path, JSON.stringify(data, null, 2));
    return `Added required scripts for ${env}`;
  } catch (e) {
    return `Error: ${e}`;
  }
}
