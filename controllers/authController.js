import { supabase } from '../supabaseClient.js'

export class AuthController {
  // Registro de usuario
  signUp = async (req, res) => {
    try {
      const { email, password, metadata = {} } = req.body

      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' })
      }

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata
        }
      })

      if (error) {
        return res.status(400).json({ error: error.message })
      }

      res.status(201).json({
        user: data.user,
        session: data.session,
        message: 'User created successfully'
      })
    } catch (error) {
      console.error('SignUp error:', error)
      res.status(500).json({ error: 'Internal server error' })
    }
  }

  // Inicio de sesión
  signIn = async (req, res) => {
    try {
      const { email, password } = req.body

      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' })
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) {
        return res.status(401).json({ error: error.message })
      }

      res.json({
        user: data.user,
        session: data.session,
        message: 'Signed in successfully'
      })
    } catch (error) {
      console.error('SignIn error:', error)
      res.status(500).json({ error: 'Internal server error' })
    }
  }

  // Cerrar sesión
  signOut = async (req, res) => {
    try {
      const { error } = await supabase.auth.signOut()

      if (error) {
        return res.status(400).json({ error: error.message })
      }

      res.json({ message: 'Signed out successfully' })
    } catch (error) {
      console.error('SignOut error:', error)
      res.status(500).json({ error: 'Internal server error' })
    }
  }

  // Refrescar token
  refreshToken = async (req, res) => {
    try {
      const { refresh_token: refreshToken } = req.body // eslint-disable-line camelcase

      if (!refreshToken) {
        return res.status(400).json({ error: 'Refresh token is required' })
      }

      const { data, error } = await supabase.auth.refreshSession({
        refresh_token: refreshToken // eslint-disable-line camelcase
      })

      if (error) {
        return res.status(401).json({ error: error.message })
      }

      res.json({
        session: data.session,
        user: data.user,
        message: 'Token refreshed successfully'
      })
    } catch (error) {
      console.error('Refresh token error:', error)
      res.status(500).json({ error: 'Internal server error' })
    }
  }

  // Obtener usuario actual
  getCurrentUser = async (req, res) => {
    try {
      // El usuario ya está disponible gracias al middleware authenticateToken
      res.json({
        user: req.user,
        message: 'User retrieved successfully'
      })
    } catch (error) {
      console.error('Get current user error:', error)
      res.status(500).json({ error: 'Internal server error' })
    }
  }

  // Resetear contraseña
  resetPassword = async (req, res) => {
    try {
      const { email } = req.body

      if (!email) {
        return res.status(400).json({ error: 'Email is required' })
      }

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${process.env.FRONTEND_URL}/reset-password`
      })

      if (error) {
        return res.status(400).json({ error: error.message })
      }

      res.json({
        message: 'Password reset email sent successfully'
      })
    } catch (error) {
      console.error('Reset password error:', error)
      res.status(500).json({ error: 'Internal server error' })
    }
  }

  // Actualizar contraseña
  updatePassword = async (req, res) => {
    try {
      const { password } = req.body

      if (!password) {
        return res.status(400).json({ error: 'New password is required' })
      }

      const { data, error } = await supabase.auth.updateUser({
        password
      })

      if (error) {
        return res.status(400).json({ error: error.message })
      }

      res.json({
        user: data.user,
        message: 'Password updated successfully'
      })
    } catch (error) {
      console.error('Update password error:', error)
      res.status(500).json({ error: 'Internal server error' })
    }
  }
}
