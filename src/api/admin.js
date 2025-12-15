import request from '@/utils/request'

// 管理员登录
export function login(data) {
  return request({
    url: '/admin/login',
    method: 'post',
    data
  })
}

// 获取当前管理员信息
export function getUserInfo() {
  return request({
    url: '/admin/info',
    method: 'get'
  })
}

// 修改密码
export function updatePassword(data) {
  return request({
    url: '/admin/password',
    method: 'put',
    data
  })
}

// 管理员列表
export function getAdminList(params) {
  return request({
    url: '/admin/list',
    method: 'get',
    params
  })
}

// 添加管理员
export function addAdmin(data) {
  return request({
    url: '/admin/add',
    method: 'post',
    data
  })
}

// 更新管理员
export function updateAdmin(adminId, data) {
  return request({
    url: `/admin/update/${adminId}`,
    method: 'put',
    data
  })
}

// 删除管理员
export function deleteAdmin(adminId) {
  return request({
    url: `/admin/delete/${adminId}`,
    method: 'delete'
  })
}
