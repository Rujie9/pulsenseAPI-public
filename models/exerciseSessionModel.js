import { supabase, createAuthenticatedClient } from '../supabaseClient.js'

export class ExerciseSessionModel {
  static async getAll (accessToken = null) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise_session')
      .select('*')

    if (error) throw new Error(error.message)
    return data
  }

  static async getById ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise_session')
      .select('*')
      .eq('exercise_session_id', id)
      .single()

    if (error) throw new Error(error.message)
    return data
  }

  static async getByGymSessionId ({ gymSessionId, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise_session')
      .select('*')
      .eq('gym_session_id', gymSessionId)
      .order('order', { ascending: true })
    if (error) throw new Error(error.message)
    return data
  }

  static async create ({ input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise_session')
      .insert([input])
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async update ({ id, input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise_session')
      .update(input)
      .eq('exercise_session_id', id)
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async delete ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise_session')
      .delete()
      .eq('exercise_session_id', id)

    if (error) throw new Error(error.message)
    return data.length > 0
  }
}
