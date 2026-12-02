export const APP_STORE_URL = 'https://apps.apple.com/br/app/kizuno/id6763455604'
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.kizuno.app'

const WEB_APP_URL = 'https://app.kizuno.com.br'

export const ORGANIZER_SIGNUP_URL = `${WEB_APP_URL}/signup`
export const PRIVACY_URL = `${WEB_APP_URL}/privacy-policy`
export const TERMS_URL = `${WEB_APP_URL}/terms-of-service`
export const FAQ_URL = `${WEB_APP_URL}/faq`
export const CONTACT_URL = `${WEB_APP_URL}/contact`
export const INSTAGRAM_URL = 'https://www.instagram.com/kizunooficial'
export const INSTAGRAM_DIRECT_URL = 'https://ig.me/m/kizunooficial'

// WhatsApp comercial (Luísa): quem pede a conversa pelo site cai direto nela.
const SALES_WHATSAPP = '5554996700304'
export const SALES_WHATSAPP_URL = `https://wa.me/${SALES_WHATSAPP}`

export function salesWhatsAppUrl(message: string) {
  return `${SALES_WHATSAPP_URL}?text=${encodeURIComponent(message)}`
}

// Link para fora do site abre em outra aba; o resto navega na mesma.
export function externalLinkProps(href: string) {
  return href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}
