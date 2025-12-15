/**
 * 仪表盘 Mock 数据
 */

export const mockDashboard = {
  // 获取统计数据
  getStats() {
    return {
      code: 200,
      message: 'success',
      data: {
        // 今日数据
        todayOrders: 156,
        todayOrdersChange: 12.5,
        todaySales: 28650.80,
        todaySalesChange: 8.3,
        todayVisitors: 2847,
        todayVisitorsChange: -3.2,
        todayNewUsers: 89,
        todayNewUsersChange: 15.7,
        
        // 总数据
        totalOrders: 15678,
        totalSales: 2568900.50,
        totalUsers: 12580,
        totalProducts: 856,
        
        // 待处理事项
        pendingOrders: 23,
        pendingRefunds: 5,
        lowStockProducts: 12,
        pendingReviews: 34
      }
    }
  },
  
  // 获取图表数据
  getCharts() {
    // 最近7天销售数据
    const salesData = []
    const orderData = []
    const dates = []
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      dates.push(`${date.getMonth() + 1}/${date.getDate()}`)
      salesData.push(Math.floor(Math.random() * 30000) + 10000)
      orderData.push(Math.floor(Math.random() * 150) + 50)
    }
    
    // 商品分类销售占比
    const categoryData = [
      { name: '数码电子', value: 35 },
      { name: '服装鞋帽', value: 25 },
      { name: '食品饮料', value: 20 },
      { name: '家居用品', value: 12 },
      { name: '美妆护肤', value: 8 }
    ]
    
    // 热销商品TOP10
    const hotProducts = [
      { id: 1, name: 'iPhone 15 Pro Max', sales: 2568, amount: 25680000 },
      { id: 2, name: '华为Mate 60 Pro', sales: 2134, amount: 18273600 },
      { id: 3, name: '小米14 Ultra', sales: 1856, amount: 11136000 },
      { id: 4, name: 'MacBook Pro 14', sales: 967, amount: 14505000 },
      { id: 5, name: 'AirPods Pro 2', sales: 3421, amount: 6157800 },
      { id: 6, name: '戴森吹风机', sales: 1234, amount: 4318600 },
      { id: 7, name: 'Nike Air Max', sales: 2567, amount: 3337100 },
      { id: 8, name: '兰蔻小黑瓶', sales: 1890, amount: 1984500 },
      { id: 9, name: '茅台飞天53度', sales: 456, amount: 1368000 },
      { id: 10, name: 'SK-II神仙水', sales: 1123, amount: 1571200 }
    ]
    
    // 用户增长趋势（最近30天）
    const userGrowth = []
    for (let i = 29; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      userGrowth.push({
        date: `${date.getMonth() + 1}/${date.getDate()}`,
        newUsers: Math.floor(Math.random() * 100) + 30,
        activeUsers: Math.floor(Math.random() * 500) + 200
      })
    }
    
    return {
      code: 200,
      message: 'success',
      data: {
        dates,
        salesData,
        orderData,
        categoryData,
        hotProducts,
        userGrowth
      }
    }
  }
}
