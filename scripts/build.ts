import fs from "fs/promises"
import { join } from "path"

const lines = (
  await fs.readFile(join(__dirname, "../dist/main"), "utf8")
).split("\n")

const lineImportWasm = lines.findIndex((line) =>
  line.includes("data:application/wasm;base64,"),
)
const varName = lines[lineImportWasm].match(/^const (\w+) =/)?.[1]

if (!varName) throw new Error("Can't find var name")

// remove this line
lines.splice(
  lineImportWasm,
  1,
  `import ${varName} from "./dha-release.wasm?url"`,
)

await fs.unlink(join(__dirname, "../dist/main"))
await fs.writeFile(`${join(__dirname, "../dist/main")}.js`, lines.join("\n"))
