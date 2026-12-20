import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { gzipSync } from 'node:zlib'

const root = new URL('../dist/', import.meta.url)
const read = (file) => readFileSync(new URL(file, root), 'utf8')
const html = read('index.html')
assert.match(html, /rel="canonical" href="https:\/\/ironnest\.stevenacz\.com\/"/)
assert.match(html, /name="description"/)
assert.match(html, /property="og:image:alt"/)
assert.match(html, /<noscript[\s>]/)
const graphs = [
  ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
].map((match) => JSON.parse(match[1]))
assert(graphs.some((graph) => graph['@graph']?.some((node) => node['@type'] === 'WebApplication')))
assert(!graphs.some((graph) => JSON.stringify(graph).includes('aggregateRating')))
assert(html.includes('<link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt"'))
const llms = read('llms.txt')
assert.match(llms, /^# Iron Nest Calculator\n\n> .*unofficial/i)
assert(llms.includes('English and Spanish'))
assert(llms.includes('](https://ironnest.stevenacz.com/)'))
assert(llms.includes('](https://github.com/StevenACZ/iron-nest-calculator)'))

const robots = read('robots.txt').replaceAll('\r\n', '\n')
assert.match(robots, /^Sitemap: https:\/\/ironnest\.stevenacz\.com\/sitemap\.xml$/m)
const groups = robots
  .trim()
  .toLowerCase()
  .split(/\n\s*\n/)
for (const bot of [
  '*',
  'OAI-SearchBot',
  'GPTBot',
  'ChatGPT-User',
  'ClaudeBot',
  'anthropic-ai',
  'PerplexityBot',
  'Google-Extended',
  'CCBot',
  'Bingbot',
]) {
  const group = groups.find((g) => g.startsWith(`user-agent: ${bot.toLowerCase()}\n`))
  assert(group, `Missing robots group for ${bot}`)
  assert.match(group, /^allow: \/$/m)
  assert.match(group, /^disallow: \/cdn-cgi\/$/m)
}

const indexNowKey = '23ac356eeea066501e1f2f20fe89878c'
assert.equal(read(`${indexNowKey}.txt`).trim(), indexNowKey)
assert.match(read('sitemap.xml'), /<loc>https:\/\/ironnest\.stevenacz\.com\/<\/loc>/)
const image = readFileSync(new URL('og.png', root))
assert.equal(image.readUInt32BE(16), 1200)
assert.equal(image.readUInt32BE(20), 630)
for (const match of html.matchAll(/(?:src|href)="(\/assets\/[^"?#]+)"/g)) {
  const asset = new URL(match[1].slice(1), root)
  assert(existsSync(asset), `Missing build asset: ${match[1]}`)
  if (match[1].endsWith('.js'))
    assert(gzipSync(readFileSync(asset)).length < 160000, 'JavaScript chunk exceeds 160 kB gzip')
}
console.log('SEO, static output and asset budgets verified.')
