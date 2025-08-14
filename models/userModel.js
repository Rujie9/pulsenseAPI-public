import { supabase, createAuthenticatedClient } from '../supabaseClient.js'

export class UserModel {
  static async getAll (accessToken = null) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('app_user')
      .select('*')

    if (error) throw new Error(error.message)
    return data
  }

  static async getById ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('app_user')
      .select('*')
      .eq('user_id', id)
      .single()

    if (error) throw new Error(error.message)
    return data
  }

  static async getByUserName ({ user_name, accessToken = null }) { // eslint-disable-line camelcase
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('app_user')
      .select('*')
      .eq('user_name', user_name)
      .single()
    if (error) throw new Error(error.message)
    return data
  }

  static async getByEmail ({ email, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('app_user')
      .select('*')
      .eq('email', email)
      .single()
    if (error) throw new Error(error.message)
    return data
  }

  static async getByAuthUserId ({ auth_user_id, accessToken = null }) { // eslint-disable-line camelcase
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('app_user')
      .select('*')
      .eq('auth_user_id', auth_user_id)
      .single()
    if (error) throw new Error(error.message)
    return data
  }

  static async create ({ input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('app_user')
      .insert([input])
      .select() // Devuelve el registro recién creado

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async update ({ id, input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('app_user')
      .update(input)
      .eq('user_id', id)
      .select() // Devuelve el registro actualizado

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async delete ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('app_user')
      .delete()
      .eq('user_id', id)

    if (error) throw new Error(error.message)
    return data.length > 0
  }
}
