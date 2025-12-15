import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

// 静态路由
export const constantRoutes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录', hidden: true }
  },
  {
    path: '/404',
    name: '404',
    component: () => import('@/views/error/404.vue'),
    meta: { title: '404', hidden: true }
  },
  {
    path: '/',
    redirect: '/dashboard',
    component: () => import('@/layout/index.vue'),
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '首页', svgIcon: '首页', iconType: 'primary', affix: true }
      }
    ]
  },
  {
    path: '/admin',
    component: () => import('@/layout/index.vue'),
    redirect: '/admin/list',
    name: 'AdminManage',
    meta: { title: '管理员管理', svgIcon: '管理员管理', iconType: 'primary' },
    children: [
      {
        path: 'list',
        name: 'AdminList',
        component: () => import('@/views/admin/list.vue'),
        meta: { title: '管理员列表', svgIcon: '管理员列表', iconType: 'secondary' }
      }
    ]
  },
  {
    path: '/user',
    component: () => import('@/layout/index.vue'),
    redirect: '/user/list',
    name: 'UserManage',
    meta: { title: '用户管理', svgIcon: '用户管理', iconType: 'primary' },
    children: [
      {
        path: 'list',
        name: 'UserList',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '用户列表', svgIcon: '用户列表', iconType: 'secondary' }
      },
      {
        path: 'detail/:id',
        name: 'UserDetail',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '用户详情', svgIcon: '用户详情', iconType: 'secondary', hidden: true }
      }
    ]
  },
  {
    path: '/product',
    component: () => import('@/layout/index.vue'),
    redirect: '/product/list',
    name: 'ProductManage',
    meta: { title: '商品管理', svgIcon: '商品管理', iconType: 'primary' },
    children: [
      {
        path: 'list',
        name: 'ProductList',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '商品列表', svgIcon: '商品列表', iconType: 'secondary' }
      },
      {
        path: 'category',
        name: 'ProductCategory',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '商品分类', svgIcon: '商品分类', iconType: 'secondary' }
      },
      {
        path: 'brand',
        name: 'ProductBrand',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '品牌管理', svgIcon: '品牌管理', iconType: 'secondary' }
      }
    ]
  },
  {
    path: '/order',
    component: () => import('@/layout/index.vue'),
    redirect: '/order/list',
    name: 'OrderManage',
    meta: { title: '订单管理', svgIcon: '订单管理', iconType: 'primary' },
    children: [
      {
        path: 'list',
        name: 'OrderList',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '订单列表', svgIcon: '订单列表', iconType: 'secondary' }
      },
      {
        path: 'detail/:id',
        name: 'OrderDetail',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '订单详情', svgIcon: '订单详情', iconType: 'secondary', hidden: true }
      },
      {
        path: 'ship',
        name: 'OrderShip',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '发货管理', svgIcon: '发货管理', iconType: 'secondary' }
      }
    ]
  },
  {
    path: '/promotion',
    component: () => import('@/layout/index.vue'),
    redirect: '/promotion/coupon',
    name: 'PromotionManage',
    meta: { title: '营销管理', svgIcon: '营销管理', iconType: 'primary' },
    children: [
      {
        path: 'coupon',
        name: 'CouponManage',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '优惠卷管理', svgIcon: '优惠卷管理', iconType: 'secondary' }
      },
      {
        path: 'seckill',
        name: 'SeckillManage',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '秒杀活动', svgIcon: '秒杀活动', iconType: 'secondary' }
      },
      {
        path: 'groupbuy',
        name: 'GroupbuyManage',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '拼团活动', svgIcon: '拼团活动', iconType: 'secondary' }
      }
    ]
  },
  {
    path: '/statistics',
    component: () => import('@/layout/index.vue'),
    redirect: '/statistics/sales',
    name: 'StatisticsManage',
    meta: { title: '统计分析', svgIcon: '统计分析', iconType: 'primary' },
    children: [
      {
        path: 'sales',
        name: 'SalesTrend',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '销售趋势', svgIcon: '销售趋势', iconType: 'secondary' }
      },
      {
        path: 'product',
        name: 'ProductRank',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '商品排行', svgIcon: '商品排行', iconType: 'secondary' }
      },
      {
        path: 'user',
        name: 'UserGrowth',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '用户增长', svgIcon: '用户增长报', iconType: 'secondary' }
      }
    ]
  },
  {
    path: '/system',
    component: () => import('@/layout/index.vue'),
    redirect: '/system/config',
    name: 'SystemManage',
    meta: { title: '系统设置', svgIcon: '系统设置', iconType: 'primary' },
    children: [
      {
        path: 'config',
        name: 'SystemConfig',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '系统配置', svgIcon: '系统配置', iconType: 'secondary' }
      },
      {
        path: 'role',
        name: 'RoleManage',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '角色权限', svgIcon: '角色权限', iconType: 'secondary' }
      }
    ]
  }
]

// 动态路由(需要权限)
export const asyncRoutes = [
  // 404页面必须放在最后
  { path: '/:pathMatch(.*)*', redirect: '/404', hidden: true }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: constantRoutes,
  scrollBehavior: () => ({ top: 0 })
})

// 路由守卫
router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()
  
  console.log('[Router Guard] to:', to.path, 'token:', !!userStore.token, 'userInfo:', !!userStore.userInfo)
  
  if (userStore.token) {
    if (to.path === '/login') {
      // 已登录访问登录页，跳转首页
      console.log('[Router Guard] Already logged in, redirect to /')
      next({ path: '/' })
    } else {
      // 检查是否已获取用户信息
      if (!userStore.userInfo) {
        try {
          console.log('[Router Guard] Getting user info...')
          await userStore.getUserInfo()
          console.log('[Router Guard] User info loaded, proceeding')
          next({ ...to, replace: true })
        } catch (error) {
          console.error('[Router Guard] 获取用户信息失败:', error)
          await userStore.logout()
          next(`/login?redirect=${to.path}`)
        }
      } else {
        console.log('[Router Guard] User info exists, proceeding')
        next()
      }
    }
  } else {
    // 未登录
    if (to.path === '/login') {
      console.log('[Router Guard] Not logged in, allowing login page')
      next()
    } else {
      console.log('[Router Guard] Not logged in, redirect to login')
      next(`/login?redirect=${to.path}`)
    }
  }
})

export default router
