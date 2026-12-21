'use server'

import { revalidatePath } from 'next/cache'
import { getSupabaseAdmin } from '@/utils/supabase/admin'
import { getAdminSession } from '../actions'

export interface AdminSuggestionItem {
  id: string
  user_id?: string | null
  name?: string | null
  email?: string | null
  category?: string | null
  title?: string | null
  message: string
  status?: string | null
  created_at: string
}

export async function getAdminFeedbackList(): Promise<AdminSuggestionItem[]> {
  const session = await getAdminSession()
  if (!session) return []

  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('suggestions')
    .select('id, user_id, name, email, category, title, message, status, created_at')
    .order('created_at', { ascending: false })
    .limit(200)

  if (error || !data) {
    console.error('Failed to fetch suggestions:', error)
    return []
  }
  return data as AdminSuggestionItem[]
}

export async function updateFeedbackStatus(
  id: string,
  status: 'new' | 'reviewed' | 'resolved'
) {
  const session = await getAdminSession()
  if (!session) return { error: 'Unauthorized' }

  const supabase = getSupabaseAdmin()
  const { error } = await supabase
    .from('suggestions')
    .update({ status })
    .eq('id', id)

  if (error) return { error: error.message }
  revalidatePath('/admin/feedback')
  revalidatePath('/admin')
  return { success: true }
}

export async function deleteFeedbackItem(id: string) {
  const session = await getAdminSession()
  if (!session) return { error: 'Unauthorized' }

  const supabase = getSupabaseAdmin()
  const { error } = await supabase.from('suggestions').delete().eq('id', id)

  if (error) return { error: error.message }
  revalidatePath('/admin/feedback')
  revalidatePath('/admin')
  return { success: true }
}
