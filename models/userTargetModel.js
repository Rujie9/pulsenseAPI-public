import { supabase, createAuthenticatedClient } from '../supabaseClient.js'

export class UserTargetModel {
  static async getAll (accessToken = null) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('user_targets')
      .select('*')

    if (error) throw new Error(error.message)
    return data
  }

  static async getById ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('user_targets')
      .select('*')
      .eq('target_id', id)
      .single()

    if (error) throw new Error(error.message)
    return data
  }

  static async getByUserId ({ userId, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('user_targets')
      .select('*')
      .eq('user_id', userId)

    if (error) throw new Error(error.message)
    return data
  }

  static async getActiveByUserId ({ userId, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('user_targets')
      .select('*')
      .eq('user_id', userId)
      .eq('is_active', true)
      .lte('active_from', new Date().toISOString())
      .or(`active_until.is.null,active_until.gte.${new Date().toISOString()}`)

    if (error) throw new Error(error.message)
    return data
  }

  static async create ({ input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('user_targets')
      .insert([input])
      .select() // Devuelve el registro recién creado

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async update ({ id, input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('user_targets')
      .update(input)
      .eq('target_id', id)
      .select() // Devuelve el registro actualizado

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async delete ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('user_targets')
      .delete()
      .eq('target_id', id)

    if (error) throw new Error(error.message)
    return data.length > 0
  }

  static async deactivateUserTargets ({ userId, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('user_targets')
      .update({ is_active: false })
      .eq('user_id', userId)
      .eq('is_active', true)
      .select()

    if (error) throw new Error(error.message)
    return data
  }
}
