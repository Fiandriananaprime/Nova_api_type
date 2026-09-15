import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const root = path.resolve(__dirname, "..")

const apiPath = path.join(root, "src", "api.ts")
const typesPath = path.join(root, "src", "types.ts")
const indexPath = path.join(root, "src", "index.ts")

function findSchemasBlock(source) {
  const schemasIndex = source.indexOf("schemas:")

  if (schemasIndex === -1) {
    throw new Error("Impossible de trouver components.schemas dans api.ts")
  }

  const openBrace = source.indexOf("{", schemasIndex)

  if (openBrace === -1) {
    throw new Error("Impossible de trouver l'ouverture de schemas")
  }

  let depth = 1
  let inString = false
  let stringChar = null
  let inComment = false
  let inBlockComment = false

  for (let i = openBrace + 1; i < source.length; i++) {
    const char = source[i]
    const next = source[i + 1]

    if (inBlockComment) {
      if (char === "*" && next === "/") {
        inBlockComment = false
        i++
      }
      continue
    }

    if (inComment) {
      if (char === "\n") {
        inComment = false
      }
      continue
    }

    if (inString) {
      if (char === "\\" && next) {
        i++
        continue
      }

      if (char === stringChar) {
        inString = false
        stringChar = null
      }

      continue
    }

    if (char === "/" && next === "/") {
      inComment = true
      i++
      continue
    }

    if (char === "/" && next === "*") {
      inBlockComment = true
      i++
      continue
    }

    if (char === '"' || char === "'" || char === "`") {
      inString = true
      stringChar = char
      continue
    }

    if (char === "{") {
      depth++
      continue
    }

    if (char === "}") {
      depth--

      if (depth === 0) {
        return source.slice(openBrace + 1, i)
      }
    }
  }

  throw new Error("Bloc schemas non terminé")
}

function extractSchemaNames(schemasBlock) {
  const names = []

  /*
   * On cherche les propriétés du niveau DIRECT de schemas.
   *
   * Exemples acceptés :
   *
   * Error:
   * PaginationMeta:
   * Lang:
   * "SomeSchema":
   * Foo_Bar:
   */

  let depth = 0
  let inString = false
  let stringChar = null
  let inComment = false
  let inBlockComment = false

  let lineStart = 0

  for (let i = 0; i < schemasBlock.length; i++) {
    const char = schemasBlock[i]
    const next = schemasBlock[i + 1]

    if (inBlockComment) {
      if (char === "*" && next === "/") {
        inBlockComment = false
        i++
      }
      continue
    }

    if (inComment) {
      if (char === "\n") {
        inComment = false
        lineStart = i + 1
      }
      continue
    }

    if (inString) {
      if (char === "\\" && next) {
        i++
        continue
      }

      if (char === stringChar) {
        inString = false
        stringChar = null
      }

      continue
    }

    if (char === "/" && next === "/") {
      inComment = true
      i++
      continue
    }

    if (char === "/" && next === "*") {
      inBlockComment = true
      i++
      continue
    }

    if (char === '"' || char === "'" || char === "`") {
      inString = true
      stringChar = char
      continue
    }

    if (char === "{") {
      depth++
      continue
    }

    if (char === "}") {
      depth--
      continue
    }

    /*
     * Une propriété de schemas doit être au niveau 0.
     *
     * On regarde uniquement le texte après le dernier saut de ligne.
     */
    if (depth === 0 && (i === 0 || schemasBlock[i - 1] === "\n")) {
      const remaining = schemasBlock.slice(i)

      const match = remaining.match(
        /^\s*(?:"([^"]+)"|'([^']+)'|([A-Za-z_$][\w$.-]*))\s*:/
      )

      if (match) {
        const name = match[1] ?? match[2] ?? match[3]

        if (!names.includes(name)) {
          names.push(name)
        }
      }
    }
  }

  return names
}

async function main() {
  console.log("Reading src/api.ts...")

  const api = await fs.readFile(apiPath, "utf8")

  const schemasBlock = findSchemasBlock(api)
  const schemaNames = extractSchemaNames(schemasBlock)

  if (schemaNames.length === 0) {
    throw new Error(
      "Aucun schema trouvé dans components.schemas"
    )
  }

  console.log(`Found ${schemaNames.length} schemas:`)

  for (const name of schemaNames) {
    console.log(`  - ${name}`)
  }

  const typesContent = `import type { components } from "./api.js"

${schemaNames
  .map(
    (name) =>
      `export type ${name} = components["schemas"]["${name}"]`
  )
  .join("\n")}
`

  const indexContent = `export type {
${schemaNames.map((name) => `  ${name},`).join("\n")}
} from "./types.js"

export type { components, paths } from "./api.js"
`

  await fs.writeFile(typesPath, typesContent, "utf8")
  await fs.writeFile(indexPath, indexContent, "utf8")

  console.log("")
  console.log("Generated successfully:")
  console.log(`  ${path.relative(root, typesPath)}`)
  console.log(`  ${path.relative(root, indexPath)}`)
}

main().catch((error) => {
  console.error("")
  console.error("Generation failed:")
  console.error(error.message)
  process.exit(1)
})