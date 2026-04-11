import { github, help, version } from "./utils/prettier";

export default async function test() {
  let args = process.argv;
  const firstArg = process.argv0.split("\\");
  const env = firstArg[firstArg.length - 1].replace(".exe", "");
  args.splice(0, 2);
  let flag = args.toString();
  switch (flag) {
    case "-rc":
      return `Prettierrc file flag working`;
    case "-ig":
      return `Prettierignore file flag working`;
    case "-github":
    case "-git":
      return `Github flag working : ${github}`;
    case "-all":
      return `All flag working`;
    case "--help":
    case "-h":
      return `Help flag working.\n${help}`;
    case "-v":
    case "--version":
      return `Verison flag working : ${version}`;
    case "-s":
    case "--script":
      return `Script flag working`;
    default:
      return `Invalid flag mode, try -h | --help`;
  }
}

const result = await test();
if (result !== undefined && result !== null) {
  console.log(result);
} else {
  console.log("Pretties: Operation completed.");
}
