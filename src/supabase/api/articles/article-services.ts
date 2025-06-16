import { getCategoryIdByName } from '@/supabase/api/categories/category-services'
import type {
  ArticleCategory,
  ShowCardArticle,
  Article,
  InsertArticle,
} from '@/supabase/types'
import { createBuildTimeClient } from '@/utils/supabase/build-time'
import { createClientSideClient } from '@/utils/supabase/client'
import { createServerSideClient } from '@/utils/supabase/server'
import { notFound } from 'next/navigation'

export const fetchRecentArticlesByCategory = async (
  categoryNameEn: ArticleCategory,
): Promise<{ articles: ShowCardArticle[] }> => {
  const supabase = await createServerSideClient()

  try {
    const categoryId = await getCategoryIdByName(categoryNameEn)

    const { data, error } = await supabase
      .from('articles')
      .select(
        `
            id, 
            cover_image, 
            title_en, 
            title_ka,
            slug, 
            category:categories(name_en, name_ka, slug)
          `,
      )
      .eq('category_id', categoryId)
      .order('created_at', { ascending: false })
      .limit(5)
    if (error) {
      throw new Error(`Error fetching articles: ${error.message}`)
    }

    return {
      articles: data,
    }
  } catch (err) {
    console.error(err)
    throw err
  }
}

export const fetchArticlesByCategory = async (
  categoryNameEn: ArticleCategory,
  page: number = 1,
  pageSize: number = 5,
): Promise<{ articles: ShowCardArticle[]; hasNextPage: boolean }> => {
  const supabase = createClientSideClient()

  try {
    const start = (page - 1) * pageSize + 5 // Skip the first 6 items for subsequent pages
    const end = start + pageSize - 1

    const categoryId = await getCategoryIdByName(categoryNameEn)

    const { data, error } = await supabase
      .from('articles')
      .select(
        `
            id, 
            cover_image, 
            title_en, 
            title_ka, 
            slug,
            category:categories(name_en, name_ka, slug) 
          `,
      )
      .eq('category_id', categoryId) // Use the dynamically fetched categoryId
      .order('created_at', { ascending: false })
      .range(start, end)

    if (error) {
      throw new Error(`Error fetching articles: ${error.message}`)
    }

    const hasNextPage = data.length === pageSize

    return {
      articles: data.slice(0, pageSize),
      hasNextPage,
    }
  } catch (err) {
    console.error(err)
    throw err
  }
}

export const getArticleBySlug = async (slug: string): Promise<Article> => {
  const supabase = await createServerSideClient()

  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .limit(1)
    .single()

  if (error) {
    notFound()
  }

  return data as Article
}

export const fetchMayLikeArticles = async ({
  currentArticleId,
  currentCategoryId,
  currentAuthorId,
}: {
  currentArticleId: string
  currentCategoryId: string
  currentAuthorId: string
}): Promise<{ articles: ShowCardArticle[] }> => {
  const supabase = await createServerSideClient()

  try {
    const { data, error } = await supabase
      .from('articles')
      .select(
        `
            id,
            cover_image,
            title_en,
            title_ka,
            slug,
            category:categories(name_en, name_ka, slug)
          `,
      )
      .neq('id', currentArticleId)
      .or(`category_id.eq.${currentCategoryId},author_id.eq.${currentAuthorId}`)
      .order('created_at', { ascending: false })
      .limit(5)

    if (error) {
      throw new Error(`Error fetching "may like" articles: ${error.message}`)
    }

    return {
      articles: data as ShowCardArticle[],
    }
  } catch (err) {
    console.error(err)
    throw err
  }
}

// dal function
export const fetchRandomArticles = async (
  limit: number = 9,
  categoryNameEn?: ArticleCategory,
): Promise<ShowCardArticle[]> => {
  const supabase = await createServerSideClient()

  try {
    let query = supabase
      .from('articles')
      .select(
        `
            id, 
            cover_image, 
            title_en, 
            title_ka,
            slug, 
            category:categories(name_en, name_ka, slug)
          `,
      )
      .order('created_at', { ascending: false })

    if (categoryNameEn) {
      const categoryId = await getCategoryIdByName(categoryNameEn)
      query = query.eq('category_id', categoryId)
    }

    const { data, error } = await query.limit(limit)

    if (error) {
      throw new Error(`Error fetching random articles: ${error.message}`)
    }

    if (!data) {
      throw new Error('No articles found')
    }

    const shuffledArticles = data.sort(() => Math.random() - 0.5)
    return shuffledArticles
  } catch (err) {
    console.error('Error during random articles fetching:', err)
    throw err
  }
}

export const postArticle = async (
  articleData: InsertArticle,
): Promise<void> => {
  const supabase = await createServerSideClient()

  try {
    const { error } = await supabase.from('articles').insert([
      {
        title_en: articleData.title_en,
        title_ka: articleData.title_ka,
        content: articleData.content,
        cover_image: articleData.cover_image,
        category_id: articleData.category_id,
        author_id: articleData.author_id,
        slug: articleData.slug,
      },
    ])

    if (error) {
      throw new Error(`Error inserting article: ${error.message}`)
    }
  } catch (err) {
    console.error('Error during article insertion:', err)
    throw err
  }
}

export const getAllArticleSlugs = async (options?: {
  limit?: number
  orderBy?: { column: string; ascending: boolean }
}): Promise<{ slug: string; category_slug: string }[]> => {
  const supabase = createBuildTimeClient()

  try {
    let query = supabase.from('articles').select(`
        slug,
        categories!inner(slug)
      `)

    if (options?.orderBy) {
      query = query.order(options.orderBy.column, {
        ascending: options.orderBy.ascending,
      })
    }

    if (options?.limit) {
      query = query.limit(options.limit)
    }

    const { data, error } = await query

    if (error) {
      throw new Error(`Error fetching slugs: ${error.message}`)
    }

    return (
      data
        ?.filter(
          (
            article,
          ): article is { slug: string; categories: { slug: string } } =>
            article.slug !== null,
        )
        .map((article) => ({
          slug: article.slug,
          category_slug: article.categories.slug,
        })) || []
    )
  } catch (err) {
    console.error('Error in getAllArticleSlugs:', err)
    throw err
  }
}
