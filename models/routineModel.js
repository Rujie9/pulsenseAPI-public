import { supabase, createAuthenticatedClient } from '../supabaseClient.js'

export class RoutineModel {
  static async getAll (accessToken = null) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('routine')
      .select('*')

    if (error) throw new Error(error.message)
    return data
  }

  static async getById ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('routine')
      .select('*')
      .eq('routine_id', id)
      .single()

    if (error) throw new Error(error.message)
    return data
  }

  static async getByUserId ({ userId, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('routine')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false }) // Ordena por fecha de creación
      .single()

    if (error) throw new Error(error.message)
    return data
  }

  static async create ({ input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('routine')
      .insert([input])
      .select() // Devuelve el registro recién creado

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async update ({ id, input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('routine')
      .update(input)
      .eq('routine_id', id)
      .select() // Devuelve el registro actualizado

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async delete ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('routine')
      .delete()
      .eq('routine_id', id)

    if (error) throw new Error(error.message)
    return data.length > 0
  }
}
