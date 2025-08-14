import { supabase, createAuthenticatedClient } from '../supabaseClient.js'

export class BaseModel {
  static getClient (accessToken = null) {
    return accessToken ? createAuthenticatedClient(accessToken) : supabase
  }

  static async findAll (tableName, accessToken = null, selectFields = '*') {
    const client = this.getClient(accessToken)
    const { data, error } = await client
      .from(tableName)
      .select(selectFields)

    if (error) throw new Error(error.message)
    return data
  }

  static async findById (tableName, idField, id, accessToken = null, selectFields = '*') {
    const client = this.getClient(accessToken)
    const { data, error } = await client
      .from(tableName)
      .select(selectFields)
      .eq(idField, id)
      .single()

    if (error) throw new Error(error.message)
    return data
  }

  static async findByField (tableName, field, value, accessToken = null, selectFields = '*') {
    const client = this.getClient(accessToken)
    const { data, error } = await client
      .from(tableName)
      .select(selectFields)
      .eq(field, value)
      .single()

    if (error) throw new Error(error.message)
    return data
  }

  static async create (tableName, input, accessToken = null) {
    const client = this.getClient(accessToken)
    const { data, error } = await client
      .from(tableName)
      .insert([input])
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async update (tableName, idField, id, input, accessToken = null) {
    const client = this.getClient(accessToken)
    const { data, error } = await client
      .from(tableName)
      .update(input)
      .eq(idField, id)
      .select()

    if (error) throw new Error(error.message)
    return data[0]
  }

  static async delete (tableName, idField, id, accessToken = null) {
    const client = this.getClient(accessToken)
    const { data, error } = await client
      .from(tableName)
      .delete()
      .eq(idField, id)

    if (error) throw new Error(error.message)
    return data && data.length > 0
  }
}
