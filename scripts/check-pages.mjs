import glob from 'fast-glob'
import { fileURLToPath } from 'node:url'
import { pages, unlistedPages } from '../lib/pages.ts'

const app = fileURLToPath(new URL('../app', import.meta.url))
const files = await glob('*/page.{tsx,mdx}', { cwd: app })
const routes = files.map((file) => `/${file.split('/')[0]}`)
const listed = pages.map((page) => page.path)

const problems = [
  ...routes
    .filter((route) => ![...listed, ...unlistedPages].includes(route))
    .map((route) => `${route} is missing from lib/pages.ts`),
  ...listed
    .filter((path) => !routes.includes(path))
    .map((path) => `${path} is in lib/pages.ts but has no page`),
]

if (problems.length > 0) {
  console.error(problems.join('\n'))
  process.exit(1)
}

console.log(`All ${listed.length} pages are listed.`)
