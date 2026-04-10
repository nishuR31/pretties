import fs from "node:fs/promises";
import { filePath, fileType } from "./filePath";

export default async function makeFile(mode: string, data: any) {
  try {
    let path = filePath({ file: mode as fileType });
    if (path.startsWith("Invalid file type")) {
      return path;
    }
    await fs.writeFile(path, JSON.stringify(data, null, 2));
    return `File written to ${path}`;
  } catch (e) {
    console.log(e);
    return `Error: ${e}`;
  }
}
