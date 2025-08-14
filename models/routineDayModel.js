import { supabase, createAuthenticatedClient } from '../supabaseClient.js'

export class RoutineDayModel {
  static async getAll (accessToken = null) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('routine_day')
      .select('*')

    if (error) throw new Error(error.message)
    return data
  }

  static async getById ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('routine_day')
      .select('*')
      .eq('routine_day_id', id)
      .single()

    if (error) throw new Error(error.message)
    return data
  }

  static async getByRoutineId ({ routineId, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('routine_day')
      .select('*')
      .eq('routine_id', routineId)
      .order('day_number', { ascending: true })

    if (error) throw new Error(error.message)
    return data
  }

  static async create ({ input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('routine_day')
      .insert([input])
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async update ({ id, input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('routine_day')
      .update(input)
      .eq('routine_day_id', id)
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async delete ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('routine_day')
      .delete()
      .eq('routine_day_id', id)

    if (error) throw new Error(error.message)
    return data.length > 0
  }

  static async getByRoutineDay ({ routineId, day, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('routine_day')
      .select('*')
      .eq('routine_id', routineId)
      .eq('day', day)

    if (error) throw new Error(error.message)
    return data
  }

  static async getByRoutineDate ({ routineId, date, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('routine_day')
      .select('*')
      .eq('routine_id', routineId)
      .eq('date', date)

    if (error) throw new Error(error.message)
    return data
  }
}
