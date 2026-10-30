import { expect, test } from '@playwright/test'
import {
  APP_STORE_URL,
  FAQ_URL,
  INSTAGRAM_DIRECT_URL,
  ORGANIZER_SIGNUP_URL,
  PLAY_STORE_URL,
  PRIVACY_URL,
  TERMS_URL,
} from '../lib/links'

const ORGANIZER_PAGE = '/'
const CONSUMER_PAGE = '/app'

test.describe('organizer page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(ORGANIZER_PAGE)
  })

  test('talks to the organizer about owning their audience', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toContainText('O seu público é seu')
  })

  test('sends the organizer to the Instagram direct and to the panel signup', async ({ page }) => {
    for (const section of ['section:first-of-type', '#comecar']) {
      const container = page.locator(section)
      await expect(container.getByRole('link', { name: 'Chamar no direct' })).toHaveAttribute('href', INSTAGRAM_DIRECT_URL)
      await expect(container.getByRole('link', { name: 'Criar conta de produtor' })).toHaveAttribute(
        'href',
        ORGANIZER_SIGNUP_URL,
      )
    }
  })

  // A taxa sai na conversa, não na página: decisão de produto para o organizador.
  test('leaves the fee out of the page', async ({ page }) => {
    await expect(page.locator('main')).not.toContainText('%')
  })

  test('labels the extra revenue as an example', async ({ page }) => {
    await expect(page.locator('#resultado')).toContainText('exemplo')
  })

  test('adds the example gains up to the headline', async ({ page }) => {
    const toNumber = (text: string) => Number(text.replace(/\D/g, ''))
    const gains = await page.getByTestId('example-gain').allTextContents()
    const total = await page.getByTestId('example-total').textContent()

    expect(gains).toHaveLength(3)
    expect(gains.map(toNumber).reduce((sum, value) => sum + value, 0)).toBe(toNumber(total!))
  })

  test('serves every video with a poster', async ({ page, request }) => {
    const videos = page.locator('video')
    await expect(videos).toHaveCount(2)

    for (const video of await videos.all()) {
      const poster = await video.getAttribute('poster')
      const source = await video.locator('source').getAttribute('src')
      expect((await request.head(poster!)).status()).toBe(200)
      expect((await request.head(source!)).status()).toBe(200)
    }
  })

  test('points the party crowd to the consumer page', async ({ page }) => {
    // No celular o link da barra some; o do rodapé fica.
    await expect(page.locator('footer').getByRole('link', { name: 'Para quem vai à festa' })).toHaveAttribute(
      'href',
      CONSUMER_PAGE,
    )
  })
})

test.describe('consumer page', () => {
  test('presents the consumer app with store download links', async ({ page }) => {
    await page.goto(CONSUMER_PAGE)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Ache o rolê')

    for (const section of ['section:first-of-type', '#download']) {
      const container = page.locator(section)
      await expect(container.getByRole('link', { name: 'Download on the App Store' })).toHaveAttribute('href', APP_STORE_URL)
      await expect(container.getByRole('link', { name: 'Disponível no Google Play' })).toHaveAttribute('href', PLAY_STORE_URL)
    }
  })
})

for (const path of [ORGANIZER_PAGE, CONSUMER_PAGE]) {
  test.describe(`shared checks on ${path}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(path)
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
  })
}
