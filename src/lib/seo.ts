import type { Metadata } from 'next'
import { SITE_NAME, SITE_URL } from '@/lib/site'

export const CONTENT_UPDATED = '2026-12-17'
export const CONTENT_UPDATED_LABEL = '17.12.2026.'

export type FaqItem = {
  question: string
  answer: string
}

type PageMetadataInput = {
  title: string
  description: string
  path: string
  keywords?: string[]
  type?: 'article' | 'website'
}

const OG_IMAGE_ALT = 'Kviz Matura — 1.581 pitanje za maturu i završni ispit'

export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = 'article',
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: 'bs_BA',
      url: path,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: OG_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: '/opengraph-image', alt: OG_IMAGE_ALT }],
    },
  }
}

type GuideJsonLdInput = {
  title: string
  description: string
  path: string
  breadcrumb: string
  faq?: readonly FaqItem[]
}

export function guideJsonLd({ title, description, path, breadcrumb, faq }: GuideJsonLdInput) {
  const url = `${SITE_URL}${path}`

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      headline: title,
      description,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
      publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
      datePublished: CONTENT_UPDATED,
      dateModified: CONTENT_UPDATED,
      inLanguage: 'bs',
      image: `${SITE_URL}/opengraph-image`,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Početna', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: breadcrumb, item: url },
      ],
    },
  ]

  if (faq && faq.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faq.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}
