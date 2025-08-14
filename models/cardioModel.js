import { supabase, createAuthenticatedClient } from '../supabaseClient.js'

export class CardioModel {
  static async getAll (accessToken = null) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('cardio')
      .select('*')

    if (error) throw new Error(error.message)
    return data
  }

  static async getById ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('cardio')
      .select('*')
      .eq('cardio_id', id)
      .single()

    if (error) throw new Error(error.message)
    return data
  }

  static async getByRoutineDayId ({ routineDayId, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('cardio')
      .select('*')
      .eq('routine_day_id', routineDayId)

    if (error) throw new Error(error.message)
    return data
  }

  static async create ({ input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('cardio')
      .insert([input])
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async update ({ id, input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('cardio')
      .update(input)
      .eq('cardio_id', id)
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async delete ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('cardio')
      .delete()
      .eq('cardio_id', id)

    if (error) throw new Error(error.message)
    return data.length > 0
  }
}
