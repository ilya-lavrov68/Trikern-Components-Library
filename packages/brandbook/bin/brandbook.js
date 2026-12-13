#!/usr/bin/env node
const { main } = require('../cli/main')

main(process.argv.slice(2))
  .then((code) => process.exit(typeof code === 'number' ? code : 0))
  .catch((e) => {
    // не глотаем ошибки: агент должен видеть, что сломалось
    process.stderr.write(`\n✗ ${e.stack ?? e.message}\n`)
    process.exit(1)
  })
