#!/usr/bin/env node
/**
 * Remove stale compiled files before TypeScript emits the ESM package.
 * tsc overwrites current outputs but does not delete removed source modules;
 * without a clean build, deleted components can leak into npm tarballs.
 */
const fs = require('node:fs')
const path = require('node:path')

const PKG = path.resolve(__dirname, '..', 'packages', 'ui')
const DIST = path.join(PKG, 'dist')

fs.rmSync(DIST, { recursive: true, force: true })
console.log('Старые артефакты dist удалены')
