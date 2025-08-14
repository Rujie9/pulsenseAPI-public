import { supabase, createAuthenticatedClient } from '../supabaseClient.js'

export class ExerciseSetModel {
  static async getAll (accessToken = null) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise_set')
      .select('*')

    if (error) throw new Error(error.message)
    return data
  }

  static async getById ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise_set')
      .select('*')
      .eq('exercise_set_id', id)
      .single()

    if (error) throw new Error(error.message)
    return data
  }

  static async getByExerciseSessionId ({ exerciseSessionId, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise_set')
      .select('*')
      .eq('exercise_session_id', exerciseSessionId)
      .order('set_number', { ascending: true })

    if (error) throw new Error(error.message)
    return data
  }

  static async create ({ input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise_set')
      .insert([input])
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async update ({ id, input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise_set')
      .update(input)
      .eq('exercise_set_id', id)
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async delete ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise_set')
      .delete()
      .eq('exercise_set_id', id)

    if (error) throw new Error(error.message)
    return data.length > 0
  }
}
