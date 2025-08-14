// Ejemplo de implementación en React Native con Expo
// authService.js - Servicio de autenticación para el frontend

import AsyncStorage from '@react-native-async-storage/async-storage'

const API_URL = 'http://tu-api-url.com' // Cambia por la URL de tu API

class AuthService {
  // Registro de usuario
  async signUp (email, password, metadata = {}) {
    try {
      const response = await fetch(`${API_URL}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          password,
          metadata
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Error al registrar usuario')
      }

      // Guardar tokens en AsyncStorage
      if (data.session) {
        await AsyncStorage.setItem('access_token', data.session.access_token)
        await AsyncStorage.setItem('refresh_token', data.session.refresh_token)
        await AsyncStorage.setItem('user', JSON.stringify(data.user))
      }

      return data
    } catch (error) {
      throw error
    }
  }

  // Inicio de sesión
  async signIn (email, password) {
    try {
      const response = await fetch(`${API_URL}/auth/signin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          password
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Error al iniciar sesión')
      }

      // Guardar tokens en AsyncStorage
      if (data.session) {
        await AsyncStorage.setItem('access_token', data.session.access_token)
        await AsyncStorage.setItem('refresh_token', data.session.refresh_token)
        await AsyncStorage.setItem('user', JSON.stringify(data.user))
      }

      return data
    } catch (error) {
      throw error
    }
  }

  // Cerrar sesión
  async signOut () {
    try {
      const accessToken = await AsyncStorage.getItem('access_token')

      if (accessToken) {
        await fetch(`${API_URL}/auth/signout`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          }
        })
      }

      // Limpiar AsyncStorage
      await AsyncStorage.multiRemove(['access_token', 'refresh_token', 'user'])
    } catch (error) {
      // Limpiar AsyncStorage incluso si hay error en la API
      await AsyncStorage.multiRemove(['access_token', 'refresh_token', 'user'])
      throw error
    }
  }

  // Obtener token de acceso
  async getAccessToken () {
    try {
      return await AsyncStorage.getItem('access_token')
    } catch (error) {
      return null
    }
  }

  // Obtener usuario actual
  async getCurrentUser () {
    try {
      const userString = await AsyncStorage.getItem('user')
      return userString ? JSON.parse(userString) : null
    } catch (error) {
      return null
    }
  }

  // Refrescar token
  async refreshToken () {
    try {
      const refreshToken = await AsyncStorage.getItem('refresh_token')

      if (!refreshToken) {
        throw new Error('No refresh token available')
      }

      const response = await fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          refresh_token: refreshToken
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Error al refrescar token')
      }

      // Actualizar tokens
      if (data.session) {
        await AsyncStorage.setItem('access_token', data.session.access_token)
        await AsyncStorage.setItem('refresh_token', data.session.refresh_token)
        await AsyncStorage.setItem('user', JSON.stringify(data.user))
      }

      return data
    } catch (error) {
      // Si falla el refresh, cerrar sesión
      await this.signOut()
      throw error
    }
  }

  // Verificar si el usuario está autenticado
  async isAuthenticated () {
    try {
      const accessToken = await this.getAccessToken()
      return !!accessToken
    } catch (error) {
      return false
    }
  }

  // Realizar petición autenticada
  async authenticatedFetch (url, options = {}) {
    try {
      let accessToken = await this.getAccessToken()

      if (!accessToken) {
        throw new Error('No access token available')
      }

      const response = await fetch(url, {
        ...options,
        headers: {
          ...options.headers,
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      })

      // Si el token expiró, intentar refrescar
      if (response.status === 401) {
        await this.refreshToken()
        accessToken = await this.getAccessToken()

        // Reintentar la petición con el nuevo token
        return await fetch(url, {
          ...options,
          headers: {
            ...options.headers,
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          }
        })
      }

      return response
    } catch (error) {
      throw error
    }
  }
}

export default new AuthService()

/*
EJEMPLO DE USO EN UN COMPONENTE:

import React, { useState, useEffect } from 'react'
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native'
import AuthService from './authService'

export default function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async () => {
    try {
      setIsLoading(true)
      const result = await AuthService.signIn(email, password)
      Alert.alert('Éxito', 'Sesión iniciada correctamente')
      // Navegar a la pantalla principal
    } catch (error) {
      Alert.alert('Error', error.message)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchUserData = async () => {
    try {
      const response = await AuthService.authenticatedFetch(`${API_URL}/user/123`)
      const userData = await response.json()
      console.log('User data:', userData)
    } catch (error) {
      console.error('Error fetching user data:', error)
    }
  }

  return (
    <View>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <TouchableOpacity onPress={handleLogin} disabled={isLoading}>
        <Text>{isLoading ? 'Cargando...' : 'Iniciar Sesión'}</Text>
      </TouchableOpacity>
    </View>
  )
}
*/
