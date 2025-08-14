import { supabase, createAuthenticatedClient } from '../supabaseClient.js'

export class AiRoutineModel {
  static async getAll (accessToken = null) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('ai_routine')
      .select('*')

    if (error) throw new Error(error.message)
    return data
  }

  static async getById ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('ai_routine')
      .select('*')
      .eq('ai_routine_id', id)
      .single()

    if (error) throw new Error(error.message)
    return data
  }

  static async getByUserId ({ userId, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('ai_routine')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw new Error(error.message)
    return data
  }

  static async create ({ input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('ai_routine')
      .insert([input])
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async update ({ id, input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('ai_routine')
      .update(input)
      .eq('ai_routine_id', id)
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async delete ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('ai_routine')
      .delete()
      .eq('ai_routine_id', id)

    if (error) throw new Error(error.message)
    return data.length > 0
  }
}
