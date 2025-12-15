/**
 * Mock 数据入口文件
 * 用于模拟后端 API 响应
 */

import { mockUser } from './modules/user'
import { mockAdmin } from './modules/admin'
import { mockDashboard } from './modules/dashboard'
import { mockProduct } from './modules/product'
import { mockOrder } from './modules/order'
import { mockCustomer } from './modules/customer'

// 模拟延迟
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms))

// 解析 URL 参数
const parseParams = (url) => {
  const params = {}
  const queryString = url.split('?')[1]
  if (queryString) {
    queryString.split('&').forEach(item => {
      const [key, value] = item.split('=')
      params[key] = decodeURIComponent(value)
    })
  }
  return params
}

// Mock 路由配置
const mockRoutes = [
  // 用户相关
  { method: 'post', url: '/admin/login', handler: mockUser.login },
  { method: 'get', url: '/admin/info', handler: mockUser.getUserInfo },
  { method: 'put', url: '/admin/password', handler: mockUser.updatePassword },
  
  // 管理员管理
  { method: 'get', url: '/admin/list', handler: mockAdmin.getList },
  { method: 'post', url: '/admin/add', handler: mockAdmin.add },
  { method: 'put', url: '/admin/update', handler: mockAdmin.update },
  { method: 'delete', url: '/admin/delete', handler: mockAdmin.delete },
  
  // 仪表盘
  { method: 'get', url: '/dashboard/stats', handler: mockDashboard.getStats },
  { method: 'get', url: '/dashboard/charts', handler: mockDashboard.getCharts },
  
  // 商品管理
  { method: 'get', url: '/product/list', handler: mockProduct.getList },
  { method: 'get', url: '/product/category', handler: mockProduct.getCategories },
  { method: 'post', url: '/product/add', handler: mockProduct.add },
  { method: 'put', url: '/product/update', handler: mockProduct.update },
  { method: 'delete', url: '/product/delete', handler: mockProduct.delete },
  
  // 订单管理
  { method: 'get', url: '/order/list', handler: mockOrder.getList },
  { method: 'get', url: '/order/detail', handler: mockOrder.getDetail },
  { method: 'put', url: '/order/status', handler: mockOrder.updateStatus },
  
  // 用户管理
  { method: 'get', url: '/customer/list', handler: mockCustomer.getList },
  { method: 'get', url: '/customer/detail', handler: mockCustomer.getDetail },
  { method: 'put', url: '/customer/status', handler: mockCustomer.updateStatus },
]

// Mock 请求处理器
export async function mockRequest(config) {
  const { method, url, data, params } = config
  const urlPath = url.split('?')[0]
  
  // 查找匹配的路由
  const route = mockRoutes.find(r => {
    if (r.method !== method.toLowerCase()) return false
    // 支持动态路由匹配
    if (urlPath.startsWith(r.url) || r.url === urlPath) return true
    return false
  })
  
  if (route) {
    await delay(200 + Math.random() * 300) // 模拟网络延迟
    const urlParams = parseParams(url)
    const result = route.handler({ 
      data, 
      params: { ...params, ...urlParams },
      url: urlPath 
    })
    return result
  }
  
  // 未匹配的路由返回 404
  return {
    code: 404,
    message: '接口不存在',
    data: null
  }
}

export default mockRequest
