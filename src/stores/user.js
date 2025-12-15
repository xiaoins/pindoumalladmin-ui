import { defineStore } from 'pinia'
import { login, getUserInfo } from '@/api/admin'
import { getToken, setToken, removeToken } from '@/utils/auth'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: getToken(),
    userInfo: null,
    permissions: [],
    roles: []
  }),

  getters: {
    username: (state) => state.userInfo?.username || '',
    realName: (state) => state.userInfo?.realName || '',
    roleName: (state) => state.userInfo?.roleName || '',
  },

  actions: {
    // 登录
    async login(loginForm) {
      try {
        const { username, password, captcha } = loginForm
        const res = await login({ 
          username: username.trim(), 
          password, 
          captcha 
        })
        
        if (res.code === 200) {
          const { token, permissions } = res.data
          this.token = token
          this.permissions = permissions || []
          setToken(token)
          
          // 登录成功后立即获取用户信息
          await this.getUserInfo()
          
          return res
        } else {
          throw new Error(res.message || '登录失败')
        }
      } catch (error) {
        throw error
      }
    },

    // 获取用户信息
    async getUserInfo() {
      try {
        const res = await getUserInfo()
        if (res.code === 200) {
          this.userInfo = res.data
          this.permissions = res.data.permissions || []
          this.roles = [res.data.roleName] || []
          return res.data
        } else {
          throw new Error(res.message || '获取用户信息失败')
        }
      } catch (error) {
        throw error
      }
    },

    // 登出
    async logout() {
      this.token = ''
      this.userInfo = null
      this.permissions = []
      this.roles = []
      removeToken()
    },

    // 重置token
    resetToken() {
      this.token = ''
      this.permissions = []
      removeToken()
    }
  }
})
