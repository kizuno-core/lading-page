import { expect, test } from '@playwright/test'
import {
  APP_STORE_URL,
  FAQ_URL,
  ORGANIZER_SIGNUP_URL,
  PLAY_STORE_URL,
  PRIVACY_URL,
  SALES_WHATSAPP_URL,
  TERMS_URL,
} from '../lib/links'

const ORGANIZER_PAGE = '/'
const CONSUMER_PAGE = '/app'

test.describe('organizer page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(ORGANIZER_PAGE)
  })

  test('tells the venue owner what they get, in the first screen', async ({ page }) => {
    const hero = page.locator('section').first()
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Venda mais na mesma noite')
    await expect(hero).toContainText('Para pub, bar e casa com evento')
    await expect(hero).toContainText('você só paga quando vende')
    await expect(hero.getByRole('link', { name: 'Quero ver na minha casa' })).toBeInViewport()
  })

  test('has a single call to action, pointing to the demo form', async ({ page }) => {
    await expect(page.locator('section').first().getByRole('link')).toHaveCount(1)
    await expect(page.getByRole('link', { name: 'Quero ver na minha casa' })).toHaveAttribute('href', '#contato')
    await expect(page.locator('main').getByRole('link', { name: 'Criar conta de produtor' })).toHaveCount(1)
    await expect(page.locator('footer').getByRole('link', { name: 'Criar conta de produtor' })).toHaveAttribute(
      'href',
      ORGANIZER_SIGNUP_URL,
    )
  })

  test('opens the sales WhatsApp with the venue in the message', async ({ page }) => {
    await page.route('https://wa.me/**', (route) => route.fulfill({ status: 200, body: 'ok' }))
    const form = page.locator('#contato form')
    await form.getByLabel('Seu nome').fill('Rafa')
    await form.getByLabel('Nome da casa').fill('Bar do Porto')
    await form.getByLabel('Cidade').fill('Caxias do Sul')
    await form.getByRole('button', { name: 'Chamar no WhatsApp' }).click()

    await page.waitForURL(/wa\.me/)
    const url = new URL(page.url())
    expect(`${url.origin}${url.pathname}`).toBe(SALES_WHATSAPP_URL)
    expect(url.searchParams.get('text')).toBe(
      'Oi, Luísa! Sou Rafa, da Bar do Porto, em Caxias do Sul. Quero ver como o Kizuno funciona na minha casa.',
    )
  })

  test('asks for the name and the venue before opening WhatsApp', async ({ page }) => {
    await page.locator('#contato').getByRole('button', { name: 'Chamar no WhatsApp' }).click()
    await expect(page).toHaveURL(new RegExp(`${ORGANIZER_PAGE}$`))
  })

  // A taxa sai na conversa, não na página: decisão de produto para o dono da casa.
  test('leaves the fee and projected numbers out of the page', async ({ page }) => {
    const main = page.locator('main')
    await expect(main).not.toContainText('%')
    await expect(main).not.toContainText('R$')
    await expect(main).toContainText('Sem mensalidade')
  })

  test('opens a panel screenshot full size and closes it with Escape', async ({ page }) => {
    const section = page.locator('#como-funciona')
    const zoom = section.getByRole('button', { name: /^Ampliar:/ })
    await expect(zoom).toHaveCount(4)

    await zoom.first().click()
    const dialog = page.locator('dialog[open]')
    await expect(dialog).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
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

test.describe('cookie consent', () => {
  test('loads no measurement script until the visitor accepts', async ({ page }) => {
    const tracked: string[] = []
    page.on('request', (request) => {
      if (/clarity\.ms|googletagmanager|google-analytics/.test(request.url())) tracked.push(request.url())
    })
    await page.goto(ORGANIZER_PAGE)
    const banner = page.getByRole('dialog', { name: 'Aviso de cookies' })
    await expect(banner).toBeVisible()
    await banner.getByRole('button', { name: 'Só essenciais' }).click()
    await expect(banner).toBeHidden()

    await page.reload()
    await expect(page.getByRole('dialog', { name: 'Aviso de cookies' })).toHaveCount(0)
    expect(tracked).toEqual([])
  })
})

test('keeps window.clarity free for the Clarity snippet', async ({ page }) => {
  // Um elemento com id="clarity" vira window.clarity e quebra o Clarity.
  await page.goto(ORGANIZER_PAGE)
  await expect(page.locator('#clarity, #gtag, #dataLayer')).toHaveCount(0)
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
      // As imagens da ampliação ficam num <dialog> fechado até o toque: só as visíveis contam.
      const images = page.locator('img:visible')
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
