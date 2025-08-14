import { supabase, createAuthenticatedClient } from '../supabaseClient.js'

export class GymSessionModel {
  static async getAll (accessToken = null) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('gym_session')
      .select('*')

    if (error) throw new Error(error.message)
    return data
  }

  static async getById ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('gym_session')
      .select('*')
      .eq('gym_session_id', id)
      .single()

    if (error) throw new Error(error.message)
    return data
  }

  static async getByRoutineDayId ({ routineDayId, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('gym_session')
      .select('*')
      .eq('routine_day_id', routineDayId)

    if (error) throw new Error(error.message)
    return data
  }

  static async getByUserId ({ userId, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('gym_session')
      .select('*')
      .eq('user_id', userId)
      .eq('active', 1)

    if (error) throw new Error(error.message)
    return data
  }

  static async create ({ input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('gym_session')
      .insert([input])
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async update ({ id, input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('gym_session')
      .update(input)
      .eq('gym_session_id', id)
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async delete ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('gym_session')
      .delete()
      .eq('gym_session_id', id)

    if (error) throw new Error(error.message)
    return data.length > 0
  }
}
