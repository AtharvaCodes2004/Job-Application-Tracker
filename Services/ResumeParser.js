import { createRequire } from "module"

const require = createRequire(import.meta.url)
const { PDFParse } = require("pdf-parse")

export const resumeParser = async (fileBuffer) => {
  const parser = new PDFParse({ data: fileBuffer })
  const result = await parser.getText()
  return result.text
}

export default resumeParser