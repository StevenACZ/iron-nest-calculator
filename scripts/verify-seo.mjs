import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { gzipSync } from 'node:zlib'

const root = new URL('../dist/', import.meta.url)
const read = (file) => readFileSync(new URL(file, root), 'utf8')
const site = 'https://ironnest.stevenacz.com'
const i18n = readFileSync(new URL('../src/lib/i18n.ts', import.meta.url), 'utf8')
const pages = [
  {
    lang: 'en',
    file: 'index.html',
    url: `${site}/`,
    llms: '/llms.txt',
    h1: 'Ballistic Calculator',
  },
  {
    lang: 'es',
    file: 'es/index.html',
    url: `${site}/es/`,
    llms: '/es/llms.txt',
    h1: 'Calculadora Balística',
  },
]
const pick = (html, pattern) => html.match(pattern)?.[1] ?? ''
const text = (html) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()

function checkPage({ lang, file, url, llms, h1 }) {
  const html = read(file)
  assert(html.includes(`<html lang="${lang}">`), `${file}: lang`)
  assert.equal(pick(html, /rel="canonical" href="([^"]+)"/), url)
  for (const [code, href] of [
    ['en', `${site}/`],
    ['es', `${site}/es/`],
    ['x-default', `${site}/`],
  ])
    assert(
      html.includes(`<link rel="alternate" hreflang="${code}" href="${href}"`),
      `${file}: ${code}`,
    )
  const title = pick(html, /<title>([^<]+)<\/title>/)
  assert(title.length >= 30 && title.length <= 65, `${file}: title length ${title.length}`)
  assert(i18n.includes(`pageTitle: '${title}'`), `${file}: title differs from i18n.ts`)
  const description = pick(html, /name="description"\s+content="([^"]+)"/)
  assert(
    description.length >= 110 && description.length <= 155,
    `${file}: description length ${description.length}`,
  )
  assert.equal(pick(html, /property="og:url" content="([^"]+)"/), url)
  assert.equal(
    pick(html, /property="og:locale" content="([^"]+)"/),
    lang === 'es' ? 'es_ES' : 'en_US',
  )
  assert.match(html, /property="og:image:alt"/)
  const image = `${site}/og-${lang}-20261223.png`
  assert.equal(pick(html, /property="og:image"\s+content="([^"]+)"/), image)
  assert.equal(pick(html, /name="twitter:image"\s+content="([^"]+)"/), image)
  const png = readFileSync(new URL(new URL(image).pathname.slice(1), root))
  assert.equal(png.readUInt32BE(16), 1200)
  assert.equal(png.readUInt32BE(20), 630)
  assert.match(html, /<noscript[\s>]/)
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `${file}: one h1`)
  assert(text(pick(html, /<h1[^>]*>([\s\S]*?)<\/h1>/)).includes(h1), `${file}: h1`)
  assert(!html.includes('—'), `${file}: long dash`)
  assert(!html.includes('<!--about-->'), `${file}: about copy`)
  const graph = JSON.parse(
    pick(html, /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/),
  )['@graph']
  const app = graph.find((node) => node['@type'] === 'WebApplication')
  assert.equal(app?.url, url)
  assert.equal(app?.inLanguage, lang)
  assert.equal(app?.image, image)
  assert(!JSON.stringify(graph).includes('aggregateRating'))
  const faq = graph.find((node) => node['@type'] === 'FAQPage').mainEntity
  const visible = [...html.matchAll(/<dt>([\s\S]*?)<\/dt>\s*<dd>([\s\S]*?)<\/dd>/g)]
  assert.equal(faq.length, visible.length, `${file}: FAQ count`)
  faq.forEach((item, i) => {
    assert.equal(item.name, text(visible[i][1]))
    assert.equal(item.acceptedAnswer.text, text(visible[i][2]))
  })
  assert(html.includes(`<link rel="alternate" type="text/plain" href="${llms}" title="LLMs.txt"`))
  for (const match of html.matchAll(/(?:src|href)="(\/assets\/[^"?#]+)"/g)) {
    const asset = new URL(match[1].slice(1), root)
    assert(existsSync(asset), `Missing build asset: ${match[1]}`)
    if (match[1].endsWith('.js'))
      assert(gzipSync(readFileSync(asset)).length < 160000, 'JavaScript chunk exceeds 160 kB gzip')
  }
}
pages.forEach(checkPage)

const notFound = read('404.html')
assert(notFound.includes('name="robots" content="noindex, follow"'))
assert(!/rel="canonical"|hreflang="x-default"|ld\+json/.test(notFound))
assert(notFound.includes('href="/"') && notFound.includes('href="/es/"'))
assert.equal((notFound.match(/<h1[\s>]/g) ?? []).length, 1)

const llmsEs = read('es/llms.txt')
assert.match(llmsEs, /^# Calculadora de Iron Nest\n\n> .*no oficial/i)
assert(llmsEs.includes(`](${site}/es/)`))
const llms = read('llms.txt')
assert.match(llms, /^# Iron Nest Calculator\n\n> .*unofficial/i)
assert(llms.includes('English and Spanish'))
assert(llms.includes('](https://ironnest.stevenacz.com/)'))
assert(llms.includes('](https://ironnest.stevenacz.com/es/)'))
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
const sitemap = read('sitemap.xml')
assert.deepEqual(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]),
  pages.map((page) => page.url),
)
for (const code of ['en', 'es', 'x-default'])
  assert.equal(sitemap.split(`hreflang="${code}"`).length - 1, pages.length, `sitemap: ${code}`)
assert(existsSync(new URL('og.png', root)))
console.log('SEO, static output and asset budgets verified.')
