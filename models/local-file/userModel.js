import { readJSON } from '../../utils.js'

const user = readJSON('../../user.json')

export class UserModel {
  static async getAll () {
    return user
  }

  static async getById ({ id }) {
    const userData = user.find((user) => user.user_id === id)
    return userData
  }

  static async create ({ input }) {
    const newUser = {
      ...input
    }
    user.push(newUser)
    return newUser
  }

  static async update ({ id, input }) {
    const userIndex = user.findIndex((user) => user.user_id === id)
    if (userIndex === -1) {
      return false
    }
    user[userIndex] = {
      ...user[userIndex],
      ...input
    }

    return user[userIndex]
  }

  static async delete ({ id }) {
    const userIndex = user.findIndex((user) => user.user_id === id)
    if (userIndex === -1) {
      return false
    }
    user.splice(userIndex, 1)
    return true
  }
}
