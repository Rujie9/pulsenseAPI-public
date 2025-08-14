import { supabase, createAuthenticatedClient } from '../supabaseClient.js'

export class ExerciseModel {
  static async getAll (accessToken = null) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise')
      .select('*')

    if (error) throw new Error(error.message)
    return data
  }

  static async getById ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise')
      .select('*')
      .eq('exercise_id', id)
      .single()

    if (error) throw new Error(error.message)
    return data
  }

  static async create ({ input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise')
      .insert([input])
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async update ({ id, input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise')
      .update(input)
      .eq('exercise_id', id)
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async delete ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('exercise')
      .delete()
      .eq('exercise_id', id)

    if (error) throw new Error(error.message)
    return data.length > 0
  }
}
