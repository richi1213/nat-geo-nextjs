import type { ArticleCategory, Category } from '@/supabase/types'
import { createClientSideClient } from '@/utils/supabase/client'
import { createServerSideClient } from '@/utils/supabase/server'

export const getCategoryIdByName = async (
  categoryNameEn: ArticleCategory,
): Promise<string> => {
  const supabase = createClientSideClient()

  const { data, error } = await supabase
    .from('categories')
    .select('id')
    .eq('name_en', categoryNameEn)
    .single()

  if (error) {
    throw new Error(`Error fetching category: ${error.message}`)
  }

  return data?.id
}

export const getCategoryByName = async (
  categoryNameEn: ArticleCategory,
): Promise<Category> => {
  const supabase = await createServerSideClient()

  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('name_en', categoryNameEn)
    .single()

  if (error) {
    throw new Error(`Error fetching category: ${error.message}`)
  }

  return data
}

export const getCategorySlug = async (id: string): Promise<string> => {
  const supabase = await createServerSideClient()

  const { data, error } = await supabase
    .from('categories')
    .select('slug')
    .eq('id', id)
    .single()

  if (error) {
    throw new Error(`Error fetching category: ${error.message}`)
  }

  return data.slug
}

export const getCategoryById = async (id: string): Promise<Category> => {
  const supabase = await createServerSideClient()

  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    throw new Error(`Error fetching category by ID: ${error.message}`)
  }

  return data
}
