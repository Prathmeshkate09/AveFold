import assert from 'node:assert/strict'
import { readFile, mkdir } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { chromium, firefox, webkit } from 'playwright'
import { startPreview } from '../scripts/preview.mjs'
import { profile } from '../src/data/profile.ts'
import { createVCard } from '../src/lib/contact.ts'

const routes = [
  ['', 'Prathmesh Kate'],
  ['projects/', 'Projects'],
  ['projects/enterprise-changeops/', 'Enterprise ChangeOps'],
  ['projects/scamshield-ai/', 'ScamShield AI'],
  ['projects/catalogbridge/', 'CatalogBridge'],
  ['about/', 'Prathmesh Kate'],
  ['contact/', 'Let’s connect'],
]
let server
let url
before(async () => {
  server = await startPreview(0)
  url = server.url
  if (process.env.CAPTURE === '1') await mkdir('output/playwright/portfolio', { recursive: true })
})
after(async () => server?.close())

test('vCard escapes text and folds UTF-8 without splitting characters', () => {
  const role = 'Developer, R&D; ' + 'é'.repeat(64)
  const card = createVCard({ ...profile, role: role + '\nline' })
  for (const line of card.split('\r\n')) assert.ok(Buffer.byteLength(line) <= 75)
  assert.ok(card.replaceAll('\r\n ', '').includes('TITLE:Developer\\, R&D\\; ' + 'é'.repeat(64) + '\\nline'))
})

async function loadImages(page) {
  for (const img of await page.locator('main img').all()) {
    await img.scrollIntoViewIfNeeded()
    await img.evaluate(node => node.decode())
    assert.ok(await img.evaluate(node => node.naturalWidth > 0))
  }
  await page.evaluate(() => window.scrollTo(0, 0))
}

for (const engine of [chromium, firefox, webkit]) {
  test(engine.name(), async t => {
    const browser = await engine.launch()
    t.after(() => browser.close())
    const page = await browser.newPage({ colorScheme: 'light', reducedMotion: 'reduce' })
    page.setDefaultTimeout(8000)
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.on('response', response => {
      if (response.url().startsWith(url) && response.status() >= 400) {
        errors.push(response.status() + ' ' + response.url())
      }
    })

    await t.test('all seven static routes have meaningful content, titles and photos', async () => {
      for (const [route, heading] of routes) {
        const response = await page.goto(url + route)
        assert.equal(response.status(), 200)
        const h1 = page.getByRole('heading', { level: 1 })
        await h1.waitFor()
        assert.ok((await h1.innerText()).replace(/\s+/g,' ').includes(heading))
        assert.ok((await page.title()).includes(route === 'about/' ? 'About' : route === 'contact/' ? 'Contact' : heading))
        const description = await page.locator('meta[name="description"]').getAttribute('content')
        assert.ok(description.length > 30)
        assert.equal(await page.getByRole('navigation', { name: 'Main navigation' }).count(), 1)
        assert.equal(await page.getByRole('navigation', { name: 'Footer navigation' }).count(), 1)
        assert.ok(await page.locator('main .photograph').count())
        await loadImages(page)
      }
      await page.goto(url)
      assert.deepEqual(await page.getByRole('list', { name: 'Technical skills' }).getByRole('listitem').allTextContents(), [...profile.skills])
    })

    await t.test('desktop navigation, breadcrumbs, related projects and back navigation', async () => {
      await page.setViewportSize({ width: 1440, height: 900 })
      const nav = page.getByRole('navigation', { name: 'Main navigation' })
      await nav.getByRole('link', { name: 'Projects' }).click()
      await page.waitForURL(url + 'projects/')
      assert.equal(await nav.getByRole('link', { name: 'Projects' }).getAttribute('aria-current'), 'page')
      await page.getByRole('link', { name: 'Read case study: Enterprise ChangeOps' }).click()
      await page.waitForURL(url + 'projects/enterprise-changeops/')
      const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' })
      assert.equal(await breadcrumb.getByText('Enterprise ChangeOps').getAttribute('aria-current'), 'page')
      await page.getByRole('navigation', { name: 'Related projects' }).getByRole('link', { name: /Next project.*ScamShield AI/ }).click()
      await page.waitForURL(url + 'projects/scamshield-ai/')
      await page.goBack()
      await page.waitForURL(url + 'projects/enterprise-changeops/')
      await breadcrumb.getByRole('link', { name: 'Projects' }).click()
      await page.waitForURL(url + 'projects/')
    })

    await t.test('keyboard navigation follows the visible header controls', async () => {
      await page.goto(url)
      const header = page.getByRole('banner')
      const controls = [
        header.getByRole('link', { name: 'Skip to content' }),
        header.getByRole('link', { name: 'PK. Prathmesh Kate home' }),
        header.getByRole('link', { name: 'Home', exact: true }),
        header.getByRole('link', { name: 'Projects' }),
        header.getByRole('link', { name: 'About' }),
        header.getByRole('link', { name: 'Contact' }),
        header.getByRole('button', { name: 'Switch to dark mode' }),
      ]
      for (const control of controls) {
        await page.keyboard.press('Tab')
        assert.ok(await control.evaluate(el => document.activeElement === el))
        assert.notEqual(await control.evaluate(el => getComputedStyle(el).outlineStyle), 'none')
      }
    })

    await t.test('theme persists across pages and reloads', async () => {
      await page.getByRole('button', { name: 'Switch to dark mode' }).click()
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark')
      await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'About' }).click()
      await page.waitForURL(url + 'about/')
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark')
      await page.reload()
      await page.getByRole('button', { name: 'Switch to light mode' }).waitFor()
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark')
    })

    await t.test('ScamShield sample highlights evidence and native dialog restores focus', async () => {
      await page.goto(url + 'projects/scamshield-ai/')
      const trigger = page.getByRole('button', { name: /Featured project.*ScamShield AI/ })
      await trigger.press('Enter')
      const dialog = page.getByRole('dialog', { name: profile.featuredProject.name })
      await dialog.waitFor()
      assert.equal(await dialog.locator('mark').count(), 2)
      assert.equal(await dialog.getByRole('link', { name: 'View source on GitHub' }).getAttribute('href'), profile.featuredProject.repository)
      await page.keyboard.press('Escape')
      await dialog.waitFor({ state: 'hidden' })
      assert.ok(await trigger.evaluate(el => document.activeElement === el))
    })

    await t.test('mobile navigation disclosure, escape, and route selection', async () => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto(url)
      const trigger = page.getByRole('button', { name: 'Open navigation' })
      await trigger.click()
      assert.equal(await page.getByRole('button', { name: 'Close navigation' }).getAttribute('aria-expanded'), 'true')
      await page.keyboard.press('Escape')
      assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
      await trigger.click()
      await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Contact' }).click()
      await page.waitForURL(url + 'contact/')
      assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
    })

    await t.test('Gmail compose and contact download preserve the correct details', async () => {
      const context = page.context()
      await context.route('https://mail.google.com/**', route =>
        route.fulfill({ contentType: 'text/html', body: '<title>Compose</title>' }), { times: 1 })
      const [compose] = await Promise.all([
        context.waitForEvent('page', { timeout: 8000 }),
        page.getByRole('link', { name: 'Email me' }).click(),
      ])
      await compose.waitForURL('https://mail.google.com/mail/**')
      const params = new URL(compose.url()).searchParams
      assert.equal(params.get('view'), 'cm')
      assert.equal(params.get('to'), profile.email)
      await compose.close()
      for (const [name, href] of Object.entries({ GitHub: profile.github, LinkedIn: profile.linkedin })) {
        assert.equal(await page.getByRole('main').getByRole('link', { name: new RegExp(name) }).getAttribute('href'), href)
      }
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name: 'Save Contact' }).click(),
      ])
      assert.equal(download.suggestedFilename(), 'Prathmesh-Kate.vcf')
      assert.equal(await readFile(await download.path(), 'utf8'), createVCard(profile))
      assert.match(await page.getByRole('status').innerText(), /Download started/)
    })

    await t.test('share profile uses homepage URL and provides clipboard fallback', async () => {
      const shared = await browser.newPage({ colorScheme: 'light', reducedMotion: 'reduce' })
      try {
        await shared.addInitScript(() => {
          window.copiedLink = ''
          window.sharedProfile = null
          Object.defineProperty(navigator, 'clipboard', { value: { writeText: async value => { window.copiedLink = value } }, configurable: true })
          Object.defineProperty(navigator, 'share', { value: async data => { window.sharedProfile = data }, configurable: true })
        })
        await shared.goto(url + 'contact/?ref=test')
        await shared.getByRole('button', { name: 'Share profile' }).click()
        const dialog = shared.getByRole('dialog', { name: 'Share profile' })
        const input = dialog.getByRole('textbox', { name: 'Profile link' })
        assert.equal(await input.inputValue(), url)
        await dialog.getByRole('button', { name: 'Copy link' }).click()
        await dialog.getByText('Link copied.').waitFor()
        assert.equal(await shared.evaluate(() => window.copiedLink), url)
        await dialog.getByRole('button', { name: 'Share using device' }).click()
        await dialog.getByText('Share completed.').waitFor()
        assert.deepEqual(await shared.evaluate(() => window.sharedProfile), { title: profile.firstName + ' ' + profile.lastName, text: profile.role, url })
        await shared.evaluate(() => { navigator.clipboard.writeText = async () => { throw new Error('Permission denied') } })
        await dialog.getByRole('button', { name: 'Copy link' }).click()
        await dialog.getByText('Select and copy the profile link manually.').waitFor()
        assert.equal(await input.evaluate(el => el.selectionEnd - el.selectionStart), url.length)
        await dialog.getByRole('button', { name: 'Close sharing' }).click()
        await dialog.waitFor({ state: 'hidden' })
      } finally { await shared.close() }
    })

    await t.test('responsive layouts in both themes on every route', async () => {
      for (const scheme of ['dark', 'light']) {
        await page.evaluate(value => localStorage.setItem('profile-theme', value), scheme)
        for (const [route] of routes) {
          await page.goto(url + route)
          await page.getByRole('heading', { level: 1 }).waitFor()
          for (const width of [320, 390, 768, 1024, 1440]) {
            await page.setViewportSize({ width, height: width < 768 ? 844 : 900 })
            const overflow = await page.evaluate(async () => {
              await document.fonts.ready
              const heading = document.querySelector('main h1')
              return document.documentElement.scrollWidth > innerWidth + 1 ||
                heading.scrollWidth > heading.clientWidth + 1
            })
            assert.equal(overflow, false, scheme + ' ' + route + ' overflow at ' + width)
            if (process.env.CAPTURE === '1' && [390,1440].includes(width)) {
              await loadImages(page)
              await page.screenshot({ path: 'output/playwright/portfolio/' + engine.name() + '-' + scheme + '-' + (route.split('/').filter(Boolean).join('-') || 'home') + '-' + width + '.png', fullPage: true })
            }
          }
          assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
        }
      }
    })
    assert.deepEqual(errors, [])
    await t.test('system theme and blocked storage and download fallback', async () => {
      const isolated = await browser.newPage({ colorScheme: 'dark' })
      try {
        await isolated.addInitScript(() => {
          Object.defineProperty(window, 'localStorage', { get() { throw Error('Storage blocked') } })
          URL.createObjectURL = () => { throw Error('Blob URLs blocked') }
        })
        await isolated.goto(url)
        await isolated.getByRole('button', { name: 'Switch to light mode' }).click()
        assert.equal(await isolated.locator('html').getAttribute('data-theme'), 'light')
        await isolated.getByRole('button', { name: 'Save Contact' }).click()
        assert.ok((await isolated.getByRole('main').getByRole('alert').innerText()).includes(profile.email))
      } finally { await isolated.close() }
    })
    await t.test('unknown route returns a real 404', async () => {
      const unknown = await browser.newPage()
      try {
        const response = await unknown.goto(url + 'missing-route/')
        assert.equal(response.status(), 404)
        await unknown.getByRole('heading', { name: 'Page not found.' }).waitFor()
      } finally { await unknown.close() }
    })
  })
}

