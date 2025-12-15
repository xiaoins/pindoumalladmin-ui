/**
 * 商品管理 Mock 数据
 */

// 商品分类
const categories = [
  { id: 1, name: '数码电子', parentId: 0, sort: 1 },
  { id: 2, name: '服装鞋帽', parentId: 0, sort: 2 },
  { id: 3, name: '食品饮料', parentId: 0, sort: 3 },
  { id: 4, name: '家居用品', parentId: 0, sort: 4 },
  { id: 5, name: '美妆护肤', parentId: 0, sort: 5 },
  { id: 11, name: '手机', parentId: 1, sort: 1 },
  { id: 12, name: '电脑', parentId: 1, sort: 2 },
  { id: 13, name: '配件', parentId: 1, sort: 3 },
  { id: 21, name: '男装', parentId: 2, sort: 1 },
  { id: 22, name: '女装', parentId: 2, sort: 2 },
  { id: 23, name: '运动鞋', parentId: 2, sort: 3 },
]

// 商品列表数据
const productList = [
  { id: 1, name: 'iPhone 15 Pro Max 256GB', categoryId: 11, categoryName: '手机', price: 9999, originalPrice: 10999, stock: 568, sales: 2568, status: 1, image: 'https://picsum.photos/200?random=1', createTime: '2024-09-15 10:00:00' },
  { id: 2, name: '华为Mate 60 Pro 12+512GB', categoryId: 11, categoryName: '手机', price: 8999, originalPrice: 8999, stock: 432, sales: 2134, status: 1, image: 'https://picsum.photos/200?random=2', createTime: '2024-09-20 14:30:00' },
  { id: 3, name: '小米14 Ultra 16+512GB', categoryId: 11, categoryName: '手机', price: 6499, originalPrice: 6999, stock: 756, sales: 1856, status: 1, image: 'https://picsum.photos/200?random=3', createTime: '2024-10-01 09:15:00' },
  { id: 4, name: 'MacBook Pro 14英寸 M3 Pro', categoryId: 12, categoryName: '电脑', price: 14999, originalPrice: 14999, stock: 234, sales: 967, status: 1, image: 'https://picsum.photos/200?random=4', createTime: '2024-10-10 16:45:00' },
  { id: 5, name: 'AirPods Pro 2 USB-C版', categoryId: 13, categoryName: '配件', price: 1899, originalPrice: 1999, stock: 1256, sales: 3421, status: 1, image: 'https://picsum.photos/200?random=5', createTime: '2024-10-15 11:20:00' },
  { id: 6, name: 'Nike Air Max 97 银弹', categoryId: 23, categoryName: '运动鞋', price: 1299, originalPrice: 1599, stock: 567, sales: 2567, status: 1, image: 'https://picsum.photos/200?random=6', createTime: '2024-10-20 08:30:00' },
  { id: 7, name: '优衣库轻薄羽绒服男款', categoryId: 21, categoryName: '男装', price: 499, originalPrice: 599, stock: 890, sales: 1567, status: 1, image: 'https://picsum.photos/200?random=7', createTime: '2024-11-01 10:00:00' },
  { id: 8, name: 'ZARA女士毛呢大衣', categoryId: 22, categoryName: '女装', price: 899, originalPrice: 1299, stock: 234, sales: 876, status: 1, image: 'https://picsum.photos/200?random=8', createTime: '2024-11-05 14:00:00' },
  { id: 9, name: '兰蔻小黑瓶精华肌底液50ml', categoryId: 5, categoryName: '美妆护肤', price: 1050, originalPrice: 1280, stock: 456, sales: 1890, status: 1, image: 'https://picsum.photos/200?random=9', createTime: '2024-11-10 09:30:00' },
  { id: 10, name: '茅台飞天53度500ml', categoryId: 3, categoryName: '食品饮料', price: 2999, originalPrice: 2999, stock: 89, sales: 456, status: 1, image: 'https://picsum.photos/200?random=10', createTime: '2024-11-15 16:00:00' },
  { id: 11, name: '戴森Supersonic吹风机', categoryId: 4, categoryName: '家居用品', price: 3499, originalPrice: 3990, stock: 167, sales: 1234, status: 1, image: 'https://picsum.photos/200?random=11', createTime: '2024-11-20 11:00:00' },
  { id: 12, name: 'SK-II神仙水230ml', categoryId: 5, categoryName: '美妆护肤', price: 1399, originalPrice: 1590, stock: 0, sales: 1123, status: 0, image: 'https://picsum.photos/200?random=12', createTime: '2024-11-25 15:30:00' },
]

export const mockProduct = {
  // 获取商品列表
  getList({ params }) {
    const { page = 1, pageSize = 10, keyword = '', categoryId, status } = params || {}
    
    let filtered = productList
    
    if (keyword) {
      filtered = filtered.filter(item => item.name.includes(keyword))
    }
    if (categoryId) {
      filtered = filtered.filter(item => item.categoryId === parseInt(categoryId))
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
  
  // 获取分类列表
  getCategories() {
    return {
      code: 200,
      message: 'success',
      data: categories
    }
  },
  
  // 添加商品
  add({ data }) {
    const newId = Math.max(...productList.map(p => p.id)) + 1
    const newProduct = {
      id: newId,
      ...data,
      sales: 0,
      status: 1,
      createTime: new Date().toLocaleString()
    }
    productList.push(newProduct)
    
    return {
      code: 200,
      message: '添加成功',
      data: newProduct
    }
  },
  
  // 更新商品
  update({ data, url }) {
    const id = parseInt(url.split('/').pop()) || data?.id
    const index = productList.findIndex(p => p.id === id)
    
    if (index > -1) {
      productList[index] = { ...productList[index], ...data }
      return {
        code: 200,
        message: '更新成功',
        data: productList[index]
      }
    }
    
    return {
      code: 404,
      message: '商品不存在',
      data: null
    }
  },
  
  // 删除商品
  delete({ url }) {
    const id = parseInt(url.split('/').pop())
    const index = productList.findIndex(p => p.id === id)
    
    if (index > -1) {
      productList.splice(index, 1)
      return {
        code: 200,
        message: '删除成功',
        data: null
      }
    }
    
    return {
      code: 404,
      message: '商品不存在',
      data: null
    }
  }
}
