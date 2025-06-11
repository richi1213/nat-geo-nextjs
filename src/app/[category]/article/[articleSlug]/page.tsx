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
import { getArticleBySlug } from '@/supabase/api/articles/article-services'
import { fetchAuthorById } from '@/supabase/api/profiles/profile-services'
import { getCategoryById } from '@/supabase/api/categories/category-services'

// You might also use generateStaticParams here if you want to pre-render
// specific articles, but for demonstration, let's just use runtime params.
// For a real app, you'd fetch article slugs from a database.
// export async function generateStaticParams() {
//   // Example: Fetch all article slugs from your API for all categories
//   const articles = await getAllArticleSlugs(); // Your actual data fetching
//   return articles.map(article => ({
//     category: article.category,
//     articleSlug: article.slug,
//   }));
// }

export const generateStaticParams = async () => {}

const SingleArticlePage: React.FC = async () => {
  const t = await getTranslations('common')
  const locale = await getLocale()

  //   const { articleSlug, category } = useParams()

  const {
    id,
    title_en,
    title_ka,
    cover_image,
    author_id,
    created_at,
    content,
    category_id,
  } = (await getArticleBySlug(articleSlug!)?.data) || {}

  const { data: articleCategory } = await getCategoryById(category_id!)

  const { first_name, last_name, email } =
    (await fetchAuthorById(author_id as string)?.data) || {}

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
            <Link href={`/${articleCategory?.slug}`}>{categoryName}</Link>
          </Button>
          <h1 className='text-3xl font-bold md:text-4xl'>{title}</h1>
        </SingleArticleHeading>

        <Image
          src={cover_image}
          alt={title_en}
          className='m-0 h-full w-full object-cover p-0 lg:row-span-full'
          fill
        />

        <AuthorInfo email={email!}>
          <div className='space-y-1'>
            <div className='text-slate-900'>
              {t('by')} {`${first_name} ${last_name}`}
            </div>

            <div className='text-xs text-gray-600'>
              {formatArticleDate(created_at!, locale)}
            </div>
          </div>
        </AuthorInfo>
        <Separator className='mx-auto max-w-xl bg-chart-2 lg:hidden' />
      </SingleArticleHeader>

      <SingleArticleContent content={content || ''} />
      <MayLikeArticles
        currentArticleId={id!}
        currentCategoryId={category_id!}
        currentAuthorId={author_id!}
      />
    </article>
  )
}

export default SingleArticlePage
