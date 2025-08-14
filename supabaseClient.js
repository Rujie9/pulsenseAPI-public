import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
dotenv.config()

// Crear una instancia persistente para la conexión a Supabase
let supabase

// Asegurarse de que solo se cree una instancia en producción
if (process.env.NODE_ENV === 'production') {
  if (!supabase) {
    supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY)
  }
} else {
  // En desarrollo, se crea una nueva instancia para cada invocación
  supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY)
}

// Función para crear un cliente autenticado con el token del usuario
export const createAuthenticatedClient = (accessToken) => {
  return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY, {
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    }
  })
}

// Función para establecer la sesión en el cliente existente
export const setSupabaseSession = async (accessToken, refreshToken) => {
  try {
    const { data, error } = await supabase.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken
    })
    return { data, error }
  } catch (error) {
    console.error('Error setting session:', error)
    return { data: null, error }
  }
}

export { supabase }
