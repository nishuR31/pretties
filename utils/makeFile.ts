import fs from "node:fs/promises";
import { filePath, fileType } from "./filePath";

export default async function makeFile(mode: string, data: string | any) {
  try {
    let path = filePath({ file: mode as fileType });
    if (path.startsWith("Invalid file flag")) {
      return path;
    }
    // Write string templates as plain text, not as JSON
    if (typeof data === "string") {
      await fs.writeFile(path, data); // write as plain text
    } else {
      await fs.writeFile(path, JSON.stringify(data, null, 2));
    }
    return `File written to ${path}`;
  } catch (e) {
    console.log(e);
    return `Error: ${e}`;
  }
}
