/**
 * 客户/用户管理 Mock 数据
 */

// 用户列表数据
const customerList = [
  { id: 1001, nickname: '张三', phone: '13812341234', email: 'zhangsan@qq.com', avatar: 'https://picsum.photos/100?random=101', gender: 1, birthday: '1990-05-15', balance: 1256.80, points: 8520, orderCount: 25, totalSpent: 56890.50, status: 1, registerTime: '2023-01-15 10:30:00', lastLoginTime: '2024-12-15 09:20:00' },
  { id: 1002, nickname: '李四', phone: '13956785678', email: 'lisi@163.com', avatar: 'https://picsum.photos/100?random=102', gender: 1, birthday: '1988-08-20', balance: 520.00, points: 3650, orderCount: 12, totalSpent: 23580.00, status: 1, registerTime: '2023-03-20 14:45:00', lastLoginTime: '2024-12-14 18:30:00' },
  { id: 1003, nickname: '王五', phone: '13790129012', email: 'wangwu@gmail.com', avatar: 'https://picsum.photos/100?random=103', gender: 1, birthday: '1995-12-08', balance: 0, points: 12580, orderCount: 38, totalSpent: 89650.80, status: 1, registerTime: '2022-11-10 09:15:00', lastLoginTime: '2024-12-15 11:45:00' },
  { id: 1004, nickname: '赵六', phone: '13634563456', email: 'zhaoliu@qq.com', avatar: 'https://picsum.photos/100?random=104', gender: 2, birthday: '1992-03-25', balance: 2580.50, points: 5620, orderCount: 18, totalSpent: 35680.00, status: 1, registerTime: '2023-06-08 16:20:00', lastLoginTime: '2024-12-13 20:15:00' },
  { id: 1005, nickname: '钱七', phone: '13578907890', email: 'qianqi@126.com', avatar: 'https://picsum.photos/100?random=105', gender: 2, birthday: '1998-07-12', balance: 156.00, points: 2350, orderCount: 8, totalSpent: 12580.00, status: 1, registerTime: '2024-01-20 11:30:00', lastLoginTime: '2024-12-12 14:50:00' },
  { id: 1006, nickname: '孙八', phone: '13423452345', email: 'sunba@qq.com', avatar: 'https://picsum.photos/100?random=106', gender: 1, birthday: '1985-11-30', balance: 0, points: 980, orderCount: 3, totalSpent: 8999.00, status: 0, registerTime: '2024-05-15 08:45:00', lastLoginTime: '2024-10-20 16:30:00' },
  { id: 1007, nickname: '周九', phone: '13367896789', email: 'zhoujiu@163.com', avatar: 'https://picsum.photos/100?random=107', gender: 2, birthday: '1993-09-18', balance: 890.00, points: 4560, orderCount: 15, totalSpent: 28960.50, status: 1, registerTime: '2023-08-12 13:20:00', lastLoginTime: '2024-12-14 10:25:00' },
  { id: 1008, nickname: '吴十', phone: '13201230123', email: 'wushi@gmail.com', avatar: 'https://picsum.photos/100?random=108', gender: 1, birthday: '1991-04-05', balance: 3560.00, points: 7890, orderCount: 22, totalSpent: 45680.00, status: 1, registerTime: '2023-02-28 15:10:00', lastLoginTime: '2024-12-15 08:40:00' },
  { id: 1009, nickname: '郑十一', phone: '13145674567', email: 'zheng11@qq.com', avatar: 'https://picsum.photos/100?random=109', gender: 2, birthday: '1997-01-22', balance: 0, points: 1560, orderCount: 5, totalSpent: 6580.00, status: 1, registerTime: '2024-03-10 10:00:00', lastLoginTime: '2024-12-11 19:30:00' },
  { id: 1010, nickname: '王小明', phone: '13089018901', email: 'xiaoming@163.com', avatar: 'https://picsum.photos/100?random=110', gender: 1, birthday: '2000-06-15', balance: 580.00, points: 3280, orderCount: 10, totalSpent: 18560.00, status: 1, registerTime: '2024-02-05 14:30:00', lastLoginTime: '2024-12-14 21:15:00' },
]

export const mockCustomer = {
  // 获取用户列表
  getList({ params }) {
    const { page = 1, pageSize = 10, keyword = '', status } = params || {}
    
    let filtered = customerList
    
    if (keyword) {
      filtered = filtered.filter(item => 
        item.nickname.includes(keyword) ||
        item.phone.includes(keyword) ||
        item.email.includes(keyword)
      )
    }
    if (status !== undefined && status !== '') {
      filtered = filtered.filter(item => item.status === parseInt(status))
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
  
  // 获取用户详情
  getDetail({ params, url }) {
    const id = parseInt(url.split('/').pop()) || params?.id
    const customer = customerList.find(c => c.id === id)
    
    if (customer) {
      return {
        code: 200,
        message: 'success',
        data: customer
      }
    }
    
    return {
      code: 404,
      message: '用户不存在',
      data: null
    }
  },
  
  // 更新用户状态
  updateStatus({ data }) {
    const { id, status } = data || {}
    const customer = customerList.find(c => c.id === id)
    
    if (customer) {
      customer.status = status
      return {
        code: 200,
        message: '状态更新成功',
        data: customer
      }
    }
    
    return {
      code: 404,
      message: '用户不存在',
      data: null
    }
  }
}
