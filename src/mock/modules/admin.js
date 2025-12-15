/**
 * 管理员管理 Mock 数据
 */

// 管理员列表数据
const adminList = [
  { id: 1, username: 'admin', realName: '超级管理员', phone: '13800138000', email: 'admin@pindou.com', roleName: '超级管理员', status: 1, createTime: '2024-01-01 10:00:00' },
  { id: 2, username: 'manager', realName: '运营经理', phone: '13800138001', email: 'manager@pindou.com', roleName: '运营经理', status: 1, createTime: '2024-02-15 14:30:00' },
  { id: 3, username: 'operator', realName: '客服专员', phone: '13800138002', email: 'operator@pindou.com', roleName: '客服专员', status: 1, createTime: '2024-03-20 09:15:00' },
  { id: 4, username: 'warehouse', realName: '仓库管理', phone: '13800138003', email: 'warehouse@pindou.com', roleName: '仓库管理员', status: 1, createTime: '2024-04-10 16:45:00' },
  { id: 5, username: 'finance', realName: '财务专员', phone: '13800138004', email: 'finance@pindou.com', roleName: '财务专员', status: 0, createTime: '2024-05-05 11:20:00' },
]

export const mockAdmin = {
  // 获取管理员列表
  getList({ params }) {
    const { page = 1, pageSize = 10, keyword = '' } = params || {}
    
    let filtered = adminList
    if (keyword) {
      filtered = adminList.filter(item => 
        item.username.includes(keyword) || 
        item.realName.includes(keyword) ||
        item.phone.includes(keyword)
      )
    }
    
    const start = (page - 1) * pageSize
    const end = start + parseInt(pageSize)
    const list = filtered.slice(start, end)
    
    return {
      code: 200,
      message: 'success',
      data: {
        list,
        total: filtered.length,
        page: parseInt(page),
        pageSize: parseInt(pageSize)
      }
    }
  },
  
  // 添加管理员
  add({ data }) {
    const newId = Math.max(...adminList.map(a => a.id)) + 1
    const newAdmin = {
      id: newId,
      ...data,
      status: 1,
      createTime: new Date().toLocaleString()
    }
    adminList.push(newAdmin)
    
    return {
      code: 200,
      message: '添加成功',
      data: newAdmin
    }
  },
  
  // 更新管理员
  update({ data, url }) {
    const id = parseInt(url.split('/').pop()) || data?.id
    const index = adminList.findIndex(a => a.id === id)
    
    if (index > -1) {
      adminList[index] = { ...adminList[index], ...data }
      return {
        code: 200,
        message: '更新成功',
        data: adminList[index]
      }
    }
    
    return {
      code: 404,
      message: '管理员不存在',
      data: null
    }
  },
  
  // 删除管理员
  delete({ url }) {
    const id = parseInt(url.split('/').pop())
    const index = adminList.findIndex(a => a.id === id)
    
    if (index > -1) {
      adminList.splice(index, 1)
      return {
        code: 200,
        message: '删除成功',
        data: null
      }
    }
    
    return {
      code: 404,
      message: '管理员不存在',
      data: null
    }
  }
}
