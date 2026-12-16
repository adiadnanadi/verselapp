import { QuizApp } from '@/components/quiz/quiz-app'
import { getAuthUserId } from '@/lib/auth'
import { db } from '@/lib/db'
import { accessFieldsFor } from '@/lib/access'
import { FAQ_ITEMS } from '@/lib/faq'
import type { UserInfo } from '@/lib/types'

export const dynamic = 'force-dynamic'

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}

async function getInitialUser(): Promise<UserInfo | null> {
  try {
    const userId = await getAuthUserId()
    if (!userId) return null
    const user = await db.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        accessUntil: true,
        accessRequestedAt: true,
      },
    })
    if (!user) return null
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      ...accessFieldsFor(user),
    }
  } catch {
    return null
  }
}

export default async function Page() {
  const initialUser = await getInitialUser()
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />
      <QuizApp initialUser={initialUser} />
    </>
  )
}
