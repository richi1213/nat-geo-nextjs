import { Button, Separator } from '@/components/ui'
import { formatArticleDate, getLocalizedString } from '@/utils'
import {
  AuthorInfo,
  MayLikeArticles,
  SingleArticleContent,
  SingleArticleHeader,
  SingleArticleHeading,
} from './components'
import Image from 'next/image'
import { getLocale, getTranslations } from 'next-intl/server'
import Link from 'next/link'
import {
  getAllArticleSlugs,
  getArticleBySlug,
} from '@/supabase/api/articles/article-services'
import { fetchAuthorById } from '@/supabase/api/profiles/profile-services'
import { getCategoryById } from '@/supabase/api/categories/category-services'
import { notFound } from 'next/navigation'
import { SingleArticlePageProps } from '@/app/[category]/article/[articleSlug]/types'

export const revalidate = 3600

export async function generateStaticParams() {
  try {
    const articles = await getAllArticleSlugs({
      limit: 100,
    })
    return articles.map((article) => ({
      category: article.category_slug,
      articleSlug: article.slug,
    }))
  } catch (error) {
    console.error('Error generating static params:', error)
    return []
  }
}

const SingleArticlePage: React.FC<SingleArticlePageProps> = async ({
  params,
}) => {
  const { category, articleSlug } = await params

  try {
    // 🚀 Parallel data fetching for better performance
    const [article, t, locale] = await Promise.all([
      getArticleBySlug(articleSlug),
      getTranslations('common'),
      getLocale(),
    ])

    if (!article) {
      notFound()
    }

    const {
      id,
      title_en,
      title_ka,
      cover_image,
      author_id,
      created_at,
      content,
      category_id,
    } = article

    // Parallel fetch for related data
    const [articleCategory, author] = await Promise.all([
      getCategoryById(category_id),
      fetchAuthorById(author_id),
    ])

    const { first_name = '', last_name = '', email = '' } = author || {}

    const categoryName = articleCategory
      ? getLocalizedString(
          articleCategory as Record<string, string | null>,
          'name',
          locale,
        )
      : category

    const title = getLocalizedString(
      { title_en, title_ka } as Record<string, string | null>,
      'title',
      locale,
    )

    return (
      <article>
        <SingleArticleHeader>
          <SingleArticleHeading>
            <Button className='h-6 rounded-none border-2 border-background bg-foreground px-2 text-xs font-bold uppercase tracking-widest text-primary-foreground hover:bg-background hover:text-foreground'>
              <Link href={`/${articleCategory?.slug || category}`}>
                {categoryName}
              </Link>
            </Button>
            <h1 className='text-3xl font-bold md:text-4xl'>{title}</h1>
          </SingleArticleHeading>

          {cover_image && (
            <Image
              src={cover_image}
              alt={title_en || title!}
              className='m-0 h-full w-full object-cover p-0 lg:row-span-full'
              fill
              priority
              sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
            />
          )}

          {email && (
            <AuthorInfo email={email}>
              <div className='space-y-1'>
                <div className='text-slate-900'>
                  {t('by')} {`${first_name} ${last_name}`}
                </div>
                <div className='text-xs text-gray-600'>
                  {formatArticleDate(created_at, locale)}
                </div>
              </div>
            </AuthorInfo>
          )}

          <Separator className='mx-auto max-w-xl bg-chart-2 lg:hidden' />
        </SingleArticleHeader>

        <SingleArticleContent content={content || ''} />

        <MayLikeArticles
          currentArticleId={id}
          currentCategoryId={category_id}
          currentAuthorId={author_id}
        />
      </article>
    )
  } catch (error) {
    console.error('Error loading article:', error)
    notFound()
  }
}

export default SingleArticlePage
