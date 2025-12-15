/**
 * 订单管理 Mock 数据
 */

// 订单状态
const orderStatus = {
  0: '待付款',
  1: '待发货',
  2: '已发货',
  3: '已完成',
  4: '已取消',
  5: '退款中',
  6: '已退款'
}

// 订单列表数据
const orderList = [
  { id: 1, orderNo: 'PD202412150001', userId: 1001, userName: '张三', phone: '138****1234', totalAmount: 9999, payAmount: 9799, status: 3, payType: 1, payTypeName: '微信支付', address: '北京市朝阳区xx街道xx小区', productCount: 1, createTime: '2024-12-15 10:30:00', payTime: '2024-12-15 10:32:00' },
  { id: 2, orderNo: 'PD202412150002', userId: 1002, userName: '李四', phone: '139****5678', totalAmount: 2598, payAmount: 2398, status: 2, payType: 2, payTypeName: '支付宝', address: '上海市浦东新区xx路xx号', productCount: 2, createTime: '2024-12-15 11:20:00', payTime: '2024-12-15 11:22:00' },
  { id: 3, orderNo: 'PD202412150003', userId: 1003, userName: '王五', phone: '137****9012', totalAmount: 14999, payAmount: 14999, status: 1, payType: 1, payTypeName: '微信支付', address: '广州市天河区xx大道xx楼', productCount: 1, createTime: '2024-12-15 14:15:00', payTime: '2024-12-15 14:18:00' },
  { id: 4, orderNo: 'PD202412150004', userId: 1004, userName: '赵六', phone: '136****3456', totalAmount: 499, payAmount: 449, status: 0, payType: 0, payTypeName: '未支付', address: '深圳市南山区xx科技园', productCount: 1, createTime: '2024-12-15 15:45:00', payTime: null },
  { id: 5, orderNo: 'PD202412140001', userId: 1005, userName: '钱七', phone: '135****7890', totalAmount: 3598, payAmount: 3298, status: 3, payType: 1, payTypeName: '微信支付', address: '杭州市西湖区xx商业街', productCount: 3, createTime: '2024-12-14 09:30:00', payTime: '2024-12-14 09:35:00' },
  { id: 6, orderNo: 'PD202412140002', userId: 1006, userName: '孙八', phone: '134****2345', totalAmount: 8999, payAmount: 8599, status: 5, payType: 2, payTypeName: '支付宝', address: '成都市武侯区xx广场', productCount: 1, createTime: '2024-12-14 13:20:00', payTime: '2024-12-14 13:25:00' },
  { id: 7, orderNo: 'PD202412130001', userId: 1007, userName: '周九', phone: '133****6789', totalAmount: 1899, payAmount: 1799, status: 3, payType: 1, payTypeName: '微信支付', address: '武汉市洪山区xx街道', productCount: 1, createTime: '2024-12-13 16:40:00', payTime: '2024-12-13 16:45:00' },
  { id: 8, orderNo: 'PD202412130002', userId: 1008, userName: '吴十', phone: '132****0123', totalAmount: 6499, payAmount: 6299, status: 4, payType: 0, payTypeName: '未支付', address: '南京市鼓楼区xx路', productCount: 1, createTime: '2024-12-13 18:00:00', payTime: null },
  { id: 9, orderNo: 'PD202412120001', userId: 1001, userName: '张三', phone: '138****1234', totalAmount: 2999, payAmount: 2899, status: 3, payType: 1, payTypeName: '微信支付', address: '北京市朝阳区xx街道xx小区', productCount: 1, createTime: '2024-12-12 10:00:00', payTime: '2024-12-12 10:05:00' },
  { id: 10, orderNo: 'PD202412120002', userId: 1009, userName: '郑十一', phone: '131****4567', totalAmount: 1299, payAmount: 1199, status: 6, payType: 2, payTypeName: '支付宝', address: '天津市和平区xx中心', productCount: 1, createTime: '2024-12-12 14:30:00', payTime: '2024-12-12 14:35:00' },
]

// 订单商品数据
const orderProducts = {
  1: [{ id: 1, productId: 1, name: 'iPhone 15 Pro Max 256GB', price: 9999, quantity: 1, image: 'https://picsum.photos/100?random=1' }],
  2: [
    { id: 2, productId: 5, name: 'AirPods Pro 2 USB-C版', price: 1899, quantity: 1, image: 'https://picsum.photos/100?random=5' },
    { id: 3, productId: 7, name: '优衣库轻薄羽绒服男款', price: 499, quantity: 1, image: 'https://picsum.photos/100?random=7' }
  ],
  3: [{ id: 4, productId: 4, name: 'MacBook Pro 14英寸 M3 Pro', price: 14999, quantity: 1, image: 'https://picsum.photos/100?random=4' }],
  4: [{ id: 5, productId: 7, name: '优衣库轻薄羽绒服男款', price: 499, quantity: 1, image: 'https://picsum.photos/100?random=7' }],
  5: [
    { id: 6, productId: 5, name: 'AirPods Pro 2 USB-C版', price: 1899, quantity: 1, image: 'https://picsum.photos/100?random=5' },
    { id: 7, productId: 6, name: 'Nike Air Max 97 银弹', price: 1299, quantity: 1, image: 'https://picsum.photos/100?random=6' },
    { id: 8, productId: 9, name: '兰蔻小黑瓶精华肌底液50ml', price: 1050, quantity: 1, image: 'https://picsum.photos/100?random=9' }
  ]
}

export const mockOrder = {
  // 获取订单列表
  getList({ params }) {
    const { page = 1, pageSize = 10, orderNo = '', status, startDate, endDate } = params || {}
    
    let filtered = orderList
    
    if (orderNo) {
      filtered = filtered.filter(item => item.orderNo.includes(orderNo))
    }
    if (status !== undefined && status !== '') {
      filtered = filtered.filter(item => item.status === parseInt(status))
    }
    if (startDate) {
      filtered = filtered.filter(item => item.createTime >= startDate)
    }
    if (endDate) {
      filtered = filtered.filter(item => item.createTime <= endDate + ' 23:59:59')
    }
    
    const start = (page - 1) * pageSize
    const end = start + parseInt(pageSize)
    const list = filtered.slice(start, end).map(item => ({
      ...item,
      statusName: orderStatus[item.status]
    }))
    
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
  
  // 获取订单详情
  getDetail({ params, url }) {
    const id = parseInt(url.split('/').pop()) || params?.id
    const order = orderList.find(o => o.id === id)
    
    if (order) {
      return {
        code: 200,
        message: 'success',
        data: {
          ...order,
          statusName: orderStatus[order.status],
          products: orderProducts[order.id] || []
        }
      }
    }
    
    return {
      code: 404,
      message: '订单不存在',
      data: null
    }
  },
  
  // 更新订单状态
  updateStatus({ data }) {
    const { id, status } = data || {}
    const order = orderList.find(o => o.id === id)
    
    if (order) {
      order.status = status
      return {
        code: 200,
        message: '状态更新成功',
        data: {
          ...order,
          statusName: orderStatus[order.status]
        }
      }
    }
    
    return {
      code: 404,
      message: '订单不存在',
      data: null
    }
  }
}
