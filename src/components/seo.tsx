import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  composeDocumentTitle,
  DEFAULT_OG_IMAGE_PATH,
  resolveAbsoluteAssetUrl,
  resolveCanonicalUrl,
  SITE_NAME,
} from '../lib/seo'

function upsertMeta(name: string, content: string, attribute: 'name' | 'property' = 'name') {
  const selector = `meta[${attribute}="${name}"]`
  let element = document.head.querySelector<HTMLMetaElement>(selector)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, name)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)

  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }

  element.setAttribute('href', href)
}

function upsertJsonLd(id: string, jsonLd: Record<string, unknown> | Record<string, unknown>[] | null) {
  const existing = document.head.querySelector<HTMLScriptElement>(`script[data-seo-jsonld="${id}"]`)

  if (!jsonLd) {
    existing?.remove()
    return
  }

  const script = existing ?? document.createElement('script')
  script.type = 'application/ld+json'
  script.dataset.seoJsonld = id
  script.text = JSON.stringify(jsonLd)

  if (!existing) {
    document.head.appendChild(script)
  }
}

export function Seo({
  title,
  description,
  noindex = false,
  imagePath = DEFAULT_OG_IMAGE_PATH,
  jsonLd = null,
}: {
  title: string
  description: string
  noindex?: boolean
  imagePath?: string
  jsonLd?: Record<string, unknown> | Record<string, unknown>[] | null
}) {
  const location = useLocation()

  useEffect(() => {
    const siteUrl = import.meta.env.VITE_SITE_URL as string | undefined
    const canonicalUrl = resolveCanonicalUrl(location.pathname, siteUrl)
    const imageUrl = resolveAbsoluteAssetUrl(imagePath, siteUrl)
    const documentTitle = composeDocumentTitle(title)

    document.title = documentTitle

    upsertMeta('description', description)
    upsertMeta(
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    )
    upsertMeta('theme-color', '#fdfdf8')

    upsertMeta('og:locale', 'ko_KR', 'property')
    upsertMeta('og:type', 'website', 'property')
    upsertMeta('og:site_name', SITE_NAME, 'property')
    upsertMeta('og:title', documentTitle, 'property')
    upsertMeta('og:description', description, 'property')

    upsertMeta('twitter:card', imageUrl ? 'summary_large_image' : 'summary')
    upsertMeta('twitter:title', documentTitle)
    upsertMeta('twitter:description', description)

    if (canonicalUrl) {
      upsertLink('canonical', canonicalUrl)
      upsertMeta('og:url', canonicalUrl, 'property')
    }

    if (imageUrl) {
      upsertMeta('og:image', imageUrl, 'property')
      upsertMeta('og:image:alt', `${SITE_NAME} 대표 이미지`, 'property')
      upsertMeta('twitter:image', imageUrl)
    }

    upsertJsonLd('route', jsonLd)
  }, [description, imagePath, jsonLd, location.pathname, noindex, title])

  return null
}
