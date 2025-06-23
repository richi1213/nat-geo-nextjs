import { CategoryArticles, CategoryHeader } from './components'
import { ArticleCategories } from '@/app/enums'
import { getCategoryByName } from '@/supabase/api/categories/category-services'

export const generateStaticParams = async () => {
  const categories = Object.values(ArticleCategories)
  return categories.map((category) => ({
    category,
  }))
}

export const dynamicParams = false
export const dynamic = 'force-static'

const Category: React.FC<{
  params: Promise<{ category: ArticleCategories }>
}> = async ({ params }) => {
  const { category } = await params
  const data = await getCategoryByName(category)

  return (
    <div className='bg-foreground'>
      <CategoryHeader categoryData={data} />
      <CategoryArticles category={category} />
    </div>
  )
}

export default Category
