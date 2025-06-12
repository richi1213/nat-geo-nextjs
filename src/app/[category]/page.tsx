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

const Category: React.FC<{
  params: { category: ArticleCategories }
}> = async ({ params }) => {
  const data = await getCategoryByName(params.category)

  return (
    <div>
      <CategoryHeader categoryData={data} />
      <CategoryArticles category={params.category} />
    </div>
  )
}

export default Category
