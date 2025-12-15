/**
 * 用户/登录相关 Mock 数据
 */

// 模拟 token
const generateToken = () => {
  return 'mock_token_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
}

// 当前登录用户信息
let currentUser = null

export const mockUser = {
  // 登录
  login({ data }) {
    const { username, password } = data || {}
    
    // 模拟验证
    if (username === 'admin' && password === 'admin123') {
      const token = generateToken()
      currentUser = {
        id: 1,
        username: 'admin',
        realName: '超级管理员',
        avatar: '',
        roleName: '超级管理员',
        permissions: ['*']
      }
      
      return {
        code: 200,
        message: '登录成功',
        data: {
          token,
          permissions: ['*']
        }
      }
    }
    
    // 普通管理员
    if (username === 'manager' && password === '123456') {
      const token = generateToken()
      currentUser = {
        id: 2,
        username: 'manager',
        realName: '运营经理',
        avatar: '',
        roleName: '运营经理',
        permissions: ['user:view', 'order:view', 'product:view']
      }
      
      return {
        code: 200,
        message: '登录成功',
        data: {
          token,
          permissions: ['user:view', 'order:view', 'product:view']
        }
      }
    }
    
    return {
      code: 401,
      message: '用户名或密码错误',
      data: null
    }
  },
  
  // 获取用户信息
  getUserInfo() {
    if (currentUser) {
      return {
        code: 200,
        message: 'success',
        data: currentUser
      }
    }
    
    // 默认返回管理员信息
    return {
      code: 200,
      message: 'success',
      data: {
        id: 1,
        username: 'admin',
        realName: '超级管理员',
        avatar: '',
        roleName: '超级管理员',
        permissions: ['*']
      }
    }
  },
  
  // 修改密码
  updatePassword({ data }) {
    const { oldPassword, newPassword } = data || {}
    
    if (oldPassword === 'admin123') {
      return {
        code: 200,
        message: '密码修改成功',
        data: null
      }
    }
    
    return {
      code: 400,
      message: '原密码错误',
      data: null
    }
  }
}
