import { expect, test } from '@playwright/test'
import {
  APP_STORE_URL,
  FAQ_URL,
  ORGANIZER_SIGNUP_URL,
  PLAY_STORE_URL,
  PRIVACY_URL,
  TERMS_URL,
} from '../lib/links'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('presents the consumer app with store download links', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Ache o rolê')

  for (const section of ['section:first-of-type', '#download']) {
    const container = page.locator(section)
    await expect(container.getByRole('link', { name: 'Download on the App Store' })).toHaveAttribute('href', APP_STORE_URL)
    await expect(container.getByRole('link', { name: 'Disponível no Google Play' })).toHaveAttribute('href', PLAY_STORE_URL)
  }
})

test('links the footer to the live legal and help pages', async ({ page }) => {
  const footer = page.locator('footer')

  await expect(footer.getByRole('link', { name: 'Política de Privacidade' })).toHaveAttribute('href', PRIVACY_URL)
  await expect(footer.getByRole('link', { name: 'Termos de Uso' })).toHaveAttribute('href', TERMS_URL)
  await expect(footer.getByRole('link', { name: 'Perguntas frequentes' })).toHaveAttribute('href', FAQ_URL)
})

test('points in-page anchors to existing sections', async ({ page }) => {
  const hrefs = await page.locator('a[href^="#"]').evaluateAll((links) => links.map((a) => a.getAttribute('href')))

  for (const href of hrefs) {
    await expect(page.locator(href!)).toHaveCount(1)
  }
})

test('points organizers to the panel signup with the official fee', async ({ page }) => {
  const organizers = page.locator('#produtores')

  await expect(organizers).toContainText('A partir de 5%')
  await expect(organizers.getByRole('link', { name: 'Criar conta de produtor' })).toHaveAttribute(
    'href',
    ORGANIZER_SIGNUP_URL,
  )
})

test('loads every image', async ({ page }) => {
  const images = page.locator('img')
  const count = await images.count()

  for (let index = 0; index < count; index++) {
    const image = images.nth(index)
    await image.scrollIntoViewIfNeeded()
    await expect(image).toHaveJSProperty('complete', true)
    expect(await image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
  }
})

test('has no horizontal scroll', async ({ page }) => {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(overflow).toBeLessThanOrEqual(0)
})

test('has no dead links or leftover fabricated content', async ({ page }) => {
  await expect(page.locator('a[href="#"]')).toHaveCount(0)

  const body = page.locator('body')
  for (const removed of ['Stripe', 'Sympla', '7,2 mi', 'waitlist', 'Produtora ABC']) {
    await expect(body).not.toContainText(removed, { ignoreCase: true })
  }
})
