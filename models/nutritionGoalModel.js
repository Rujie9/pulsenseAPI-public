import { supabase, createAuthenticatedClient } from '../supabaseClient.js'

export class NutritionGoalModel {
  static async getAll (accessToken = null) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('nutrition_goal')
      .select('*')

    if (error) throw new Error(error.message)
    return data
  }

  static async getById ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('nutrition_goal')
      .select('*')
      .eq('goal_id', id)
      .single()

    if (error) throw new Error(error.message)
    return data
  }

  static async getByUserId ({ userId, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('nutrition_goal')
      .select('*')
      .eq('user_id', userId)

    if (error) throw new Error(error.message)
    return data
  }

  static async getByRoutineDayId ({ routineDayId, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('nutrition_goal')
      .select('*')
      .eq('routine_day_id', routineDayId)

    if (error) throw new Error(error.message)
    return data
  }

  static async create ({ input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('nutrition_goal')
      .insert([input])
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async update ({ id, input, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('nutrition_goal')
      .update(input)
      .eq('goal_id', id)
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async delete ({ id, accessToken = null }) {
    const client = accessToken ? createAuthenticatedClient(accessToken) : supabase
    const { data, error } = await client
      .from('nutrition_goal')
      .delete()
      .eq('goal_id', id)

    if (error) throw new Error(error.message)
    return data.length > 0
  }
}
