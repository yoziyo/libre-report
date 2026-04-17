export const SITE_NAME = 'Libre CSV 분석기'
export const DEFAULT_SEO_TITLE = 'Libre CSV 시간 기반 혈당 분석'
export const DEFAULT_SEO_DESCRIPTION =
  'Libre CSV를 업로드해 시간 기반 혈당 추이, 수치 기록, 메모를 한 페이지에서 분석합니다.'
export const DEFAULT_OG_IMAGE_PATH = '/og-image.svg'

function trimTrailingSlash(value: string) {
  return value.replace(/\/+$/, '')
}

function ensureLeadingSlash(value: string) {
  if (!value) return '/'
  return value.startsWith('/') ? value : `/${value}`
}

export function resolveSiteOrigin(explicitSiteUrl?: string) {
  if (explicitSiteUrl) {
    return trimTrailingSlash(explicitSiteUrl)
  }

  if (typeof window !== 'undefined' && window.location.origin) {
    return trimTrailingSlash(window.location.origin)
  }

  return null
}

export function resolveCanonicalUrl(pathname: string, explicitSiteUrl?: string) {
  const origin = resolveSiteOrigin(explicitSiteUrl)
  if (!origin) return null

  const normalizedPath = pathname === '/' ? '' : ensureLeadingSlash(pathname)
  return `${origin}${normalizedPath}`
}

export function resolveAbsoluteAssetUrl(path: string, explicitSiteUrl?: string) {
  const origin = resolveSiteOrigin(explicitSiteUrl)
  if (!origin) return null

  return `${origin}${ensureLeadingSlash(path)}`
}

export function composeDocumentTitle(title: string) {
  return title === SITE_NAME ? title : `${title} | ${SITE_NAME}`
}
