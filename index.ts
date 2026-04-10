import makeFile from "./utils/makeFile";
import { validOptions } from "./utils/validOptions";
import { github, help, prettierrc, prettierignore } from "./utils/prettier";
import { VERSION } from "./contants";
import scriptFile from "./utils/scripts";

const index = async () => {
  let argsOptions = process.argv;
  argsOptions.splice(0, 2);
  if (argsOptions.length >= 2) return "\nPlease pass only one flag";
  let flag = argsOptions.toString();

  if (!validOptions.includes(flag)) {
    return `\nInvalid flag passed.\nPlease check -h or --help flag for help`;
  }

  switch (flag) {
    case "-rc":
      return await makeFile(prettierrc, "rc");
    case "-ig":
      return await makeFile(prettierignore, "ig");
    case "-git":
      return github;
    case "-all":
      return await Promise.all([
        makeFile(prettierrc, "rc"),
        makeFile(prettierignore, "ig"),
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

console.log(await index());
