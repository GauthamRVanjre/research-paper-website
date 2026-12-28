import { existsSync, readdirSync, readFileSync } from 'node:fs'
import Ajv2020 from 'ajv/dist/2020.js'
import addFormats from 'ajv-formats'

const schema = JSON.parse(readFileSync(new URL('../content/schema.json', import.meta.url), 'utf8'))
const ajv = new Ajv2020({ allErrors: true })
addFormats(ajv)
const validate = ajv.compile(schema)
const paperIds = new Set()
let checked = 0

const directory = new URL('../content/papers/', import.meta.url)
const files = (existsSync(directory) ? readdirSync(directory) : [])
  .filter((name) => name.endsWith('.json'))
  .map((name) => new URL(encodeURIComponent(name), directory))

for (const file of files) {
  try {
    const data = JSON.parse(readFileSync(file, 'utf8'))
    if (!validate(data)) throw new Error(ajv.errorsText(validate.errors))

    const cardIds = new Set(data.cards.map((card) => card.id))
    const quizIds = new Set(data.quiz.map((question) => question.id))
    if (cardIds.size !== data.cards.length) throw new Error('Duplicate card IDs')
    if (quizIds.size !== data.quiz.length) throw new Error('Duplicate quiz IDs')
    for (const question of data.quiz) {
      if (!cardIds.has(question.cardId)) {
        throw new Error(`Quiz question "${question.id}" references unknown card "${question.cardId}"`)
      }
    }

    if (paperIds.has(data.paper.id)) throw new Error(`Duplicate paper ID "${data.paper.id}"`)
    paperIds.add(data.paper.id)
    checked++
  } catch (error) {
    console.error(`${decodeURIComponent(file.pathname)}: ${error.message}`)
    process.exitCode = 1
  }
}

if (!process.exitCode) console.log(`Validated ${checked} paper file(s).`)
