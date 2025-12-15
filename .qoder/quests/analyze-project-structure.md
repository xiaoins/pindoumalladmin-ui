# 拼豆商城管理端前端项目 - 结构分析文档

## 一、项目概述

### 1.1 项目定位
本项目为拼豆商城(PinDou Mall)的管理端前端应用,用于为平台管理员、运营人员提供商城后台管理功能。

### 1.2 项目目标
- 提供完整的商城后台管理功能
- 支持管理员权限体系
- 实现商品、订单、用户、营销等核心业务管理
- 提供数据统计与分析能力

### 1.3 目标用户
- 超级管理员
- 运营管理员
- 商品管理员
- 客服人员
- 财务人员

## 二、技术栈分析

### 2.1 前端技术栈(基于需求文档)

| 技术 | 版本 | 用途 |
|------|------|------|
| Vue.js | 3.x | 前端核心框架 |
| Vite | 最新版 | 构建工具与开发服务器 |
| Element Plus | 最新版 | UI组件库(适合管理后台) |
| Pinia | 最新版 | 状态管理 |
| Vue Router | 4.x | 路由管理 |
| Axios | 最新版 | HTTP客户端 |
| ECharts | 5.x | 数据可视化(统计分析) |

### 2.2 后端接口基础信息

**API网关地址**: `http://localhost:8080`

**管理端基础路径**: `/admin`

**认证方式**: JWT Token (Header: `Authorization: Bearer {adminToken}`)

**数据格式**: JSON (UTF-8)

## 三、现有文件结构分析

### 3.1 文件清单

```
admin/
├── API接口文档-管理端.md          # 管理端专用接口文档
├── PinDou Mall (拼豆商城) 需求文档.md   # 整体项目需求文档
└── 后端API接口文档.md             # 用户端后端接口文档
```

### 3.2 文件内容分析

#### 3.2.1 API接口文档-管理端.md

**文档作用**: 管理端专属接口定义

**核心模块**:

| 模块编号 | 模块名称 | 主要功能 | 接口数量(概览) |
|---------|---------|---------|--------------|
| 一 | 管理员模块 | 登录、密码管理、管理员CRUD | 6个 |
| 二 | 用户管理 | 用户列表、详情、状态管理、积分调整 | 5个 |
| 三 | 商品管理 | 商品CRUD、分类/品牌管理、批量导入 | 10个 |
| 四 | 订单管理 | 订单列表、详情、发货、退款、导出 | 6个 |
| 五 | 营销管理 | 优惠券、秒杀、拼团活动管理 | 3个 |
| 六 | 统计分析 | 首页概览、销售趋势、商品排行 | 5个 |
| 七 | 系统设置 | 系统配置、角色权限、操作日志 | 5个 |
| 八 | 内容管理 | 轮播图、公告管理 | 2个 |
| 九 | 财务管理 | 提现审核、对账单 | 3个 |

**统一响应格式**:
```
成功: { code: 200, message: "操作成功", data: {}, timestamp: ... }
失败: { code: 40001, message: "错误信息", data: null, timestamp: ... }
```

**权限体系**: 基于权限代码(如 `admin:view`, `product:add`)的细粒度权限控制

#### 3.2.2 PinDou Mall 需求文档.md

**文档作用**: 整体项目需求与架构说明

**关键信息提取**:

**项目背景**:
- 基于微服务架构的电商平台
- "拼购+积分"创新模式
- Spring Cloud微服务技术栈

**微服务列表** (14个服务):
- 网关服务 (8080)
- 用户服务 (8081)
- 商品服务 (8082)
- 订单服务 (8083)
- 支付服务 (8084)
- 营销服务 (8085)
- 积分服务 (8086)
- 搜索服务 (8087)
- 购物车服务 (8088)
- 评价服务 (8089)
- 物流服务 (8090)
- 消息服务 (8091)
- 商家服务 (8092)
- 统计服务 (8093)

**核心业务领域**:
- 用户系统(注册登录、会员体系、个人中心)
- 商品系统(三级分类、搜索、库存管理)
- 订单系统(订单流程、状态机、分布式事务)
- 支付系统(微信/支付宝、积分抵扣)
- 营销系统(拼团、优惠券、秒杀)
- 豆币积分系统(获取规则、使用规则、流水)
- 物流系统(物流对接、跟踪)
- 评价系统(评价发布、展示)

**数据库设计**:
- user_db: 用户、会员、地址
- product_db: 商品、分类、品牌、库存
- order_db: 订单、订单明细(分库分表)
- payment_db: 支付、退款记录
- promotion_db: 活动、优惠券、拼团
- points_db: 积分账户、流水
- logistics_db: 物流信息
- merchant_db: 商家、店铺

**非功能性需求**:
- 性能: 10000+ QPS, 响应时间<200ms
- 可用性: 99.9%
- 安全: HTTPS、JWT、加密存储、限流防刷

#### 3.2.3 后端API接口文档.md

**文档作用**: 用户端(C端)接口文档

**模块覆盖**:
1. 用户服务: 注册、登录、个人信息
2. 商品服务: 商品列表、详情、分类
3. 购物车服务: 购物车CRUD、选中状态
4. 订单服务: 创建订单、订单列表、取消/确认收货
5. 支付服务: 创建支付、查询状态
6. 积分服务: 积分账户、流水、签到
7. 物流服务: 物流查询
8. 评价服务: 评价列表、发布评价
9. 消息服务: 消息列表、标记已读
10. 商家服务: 商家入驻、店铺列表
11. 搜索服务: 商品搜索、热搜词、历史
12. 统计服务: 数据概览(商家后台)

**特点**: 面向C端用户,需要用户登录认证(JWT Token)

## 四、管理端前端功能模块规划

### 4.1 功能模块树

基于API接口文档,管理端应包含以下功能模块:

```
管理端系统
├── 登录模块
│   ├── 管理员登录(含验证码)
│   └── 修改密码
├── 首页仪表盘
│   ├── 数据概览卡片(今日/昨日/本月/总计)
│   ├── 销售趋势图表
│   ├── 订单状态分布
│   └── 商品销售排行
├── 管理员管理
│   ├── 管理员列表(分页、搜索、筛选)
│   ├── 添加管理员
│   ├── 编辑管理员
│   └── 删除管理员
├── 用户管理
│   ├── 用户列表(分页、多条件筛选)
│   ├── 用户详情
│   ├── 禁用/启用用户
│   ├── 重置用户密码
│   └── 积分调整
├── 商品管理
│   ├── 商品列表(分页、多条件筛选)
│   ├── 商品详情
│   ├── 添加商品(含SKU管理)
│   ├── 编辑商品
│   ├── 删除商品
│   ├── 上架/下架商品
│   ├── 批量导入商品(Excel)
│   ├── 分类管理(树形结构)
│   └── 品牌管理
├── 订单管理
│   ├── 订单列表(分页、多条件筛选)
│   ├── 订单详情
│   ├── 订单发货
│   ├── 订单备注
│   ├── 订单退款
│   └── 订单导出(Excel)
├── 营销管理
│   ├── 优惠券管理
│   │   ├── 优惠券列表
│   │   └── 创建优惠券
│   ├── 秒杀活动管理
│   │   ├── 活动列表
│   │   └── 创建秒杀活动
│   └── 拼团活动管理
│       └── 活动列表
├── 统计分析
│   ├── 首页统计概览
│   ├── 销售趋势分析(图表)
│   ├── 商品销售排行
│   ├── 用户增长趋势
│   └── 订单状态分布
├── 系统设置
│   ├── 系统配置
│   ├── 角色管理
│   ├── 权限管理(树形结构)
│   └── 操作日志
├── 内容管理
│   ├── 轮播图管理
│   └── 公告管理
└── 财务管理
    ├── 提现申请列表
    ├── 审核提现
    └── 对账单
```

### 4.2 核心页面规划

| 页面名称 | 路由路径(建议) | 权限要求 | 优先级 |
|---------|--------------|---------|--------|
| 登录页 | `/login` | 无 | P0 |
| 首页仪表盘 | `/dashboard` | 已登录 | P0 |
| 管理员列表 | `/admin/list` | `admin:view` | P0 |
| 用户列表 | `/user/list` | `user:view` | P0 |
| 用户详情 | `/user/detail/:id` | `user:view` | P1 |
| 商品列表 | `/product/list` | `product:view` | P0 |
| 商品详情 | `/product/detail/:id` | `product:view` | P1 |
| 添加/编辑商品 | `/product/edit/:id?` | `product:add/edit` | P0 |
| 商品分类管理 | `/product/category` | `category:view` | P1 |
| 订单列表 | `/order/list` | `order:view` | P0 |
| 订单详情 | `/order/detail/:id` | `order:view` | P0 |
| 优惠券列表 | `/promotion/coupon` | `coupon:view` | P1 |
| 秒杀活动 | `/promotion/seckill` | `seckill:view` | P1 |
| 统计分析 | `/statistics/*` | `statistics:view` | P1 |
| 系统配置 | `/system/config` | `system:view` | P2 |
| 角色权限 | `/system/role` | `role:view` | P1 |
| 操作日志 | `/system/log` | `log:view` | P2 |
| 轮播图管理 | `/content/banner` | `banner:view` | P2 |
| 财务管理 | `/finance/*` | `finance:view` | P1 |

## 五、数据交互分析

### 5.1 接口调用关系

**登录流程**:
```
用户输入账号密码验证码 
→ POST /admin/login 
→ 获取token和权限信息 
→ 存储到本地(localStorage/sessionStorage) 
→ 后续请求Header携带token
```

**权限验证流程**:
```
登录成功获取permissions数组 
→ 前端路由守卫验证 
→ 页面按钮级权限控制(v-if/v-permission) 
→ 接口请求后端二次验证
```

**列表查询通用流程**:
```
用户操作(翻页/搜索/筛选) 
→ 组装查询参数(pageNum, pageSize, keyword, filters) 
→ GET请求对应列表接口 
→ 解析响应数据(total, list) 
→ 渲染表格组件
```

**表单提交通用流程**:
```
用户填写表单 
→ 前端验证(Element Plus表单验证) 
→ POST/PUT请求接口 
→ 处理响应(成功提示/错误提示) 
→ 返回列表页或刷新
```

### 5.2 数据状态管理需求

**全局状态(Pinia Store)**:

| Store模块 | 管理内容 |
|----------|---------|
| userStore | 登录用户信息、token、权限列表 |
| appStore | 侧边栏折叠状态、面包屑、标签页 |
| permissionStore | 动态路由、菜单权限 |
| dictStore | 数据字典(订单状态、支付方式等) |

**组件局部状态**:
- 表格数据、分页信息
- 表单数据、验证规则
- 对话框显示状态
- 加载状态(loading)

### 5.3 关键数据字典

| 字典类型 | 键值对 |
|---------|-------|
| 订单状态 | 10-待支付, 20-待发货, 30-待收货, 40-已完成, 50-已取消 |
| 支付状态 | 0-未支付, 1-已支付 |
| 支付方式 | WECHAT-微信, ALIPAY-支付宝 |
| 用户状态 | 1-正常, 0-禁用 |
| 商品状态 | 1-上架, 0-下架 |
| 优惠券类型 | 1-满减券, 2-折扣券, 3-品类券 |
| 性别 | 0-未知, 1-男, 2-女 |

## 六、技术实现要点

### 6.1 权限控制方案

**路由级权限**:
- 基于Vue Router的路由守卫
- 动态路由注册(根据用户权限过滤)
- 无权限时重定向到403页面

**按钮级权限**:
- 自定义指令 `v-permission="['admin:add']"`
- 根据permissions数组判断显示/隐藏

**接口级权限**:
- Axios拦截器统一添加token
- 401状态码自动跳转登录
- 403状态码提示无权限

### 6.2 表格组件封装建议

**通用表格组件特性**:
- 支持分页(前端分页/后端分页)
- 支持多选(批量操作)
- 支持排序
- 支持列配置(显示/隐藏)
- 支持导出Excel
- 统一加载状态
- 统一空状态

### 6.3 表单组件封装建议

**通用表单组件特性**:
- 基于Element Plus Form封装
- 统一验证规则配置
- 统一提交/取消逻辑
- 支持动态表单项
- 支持表单重置
- 图片上传组件封装
- 富文本编辑器集成

### 6.4 ECharts图表集成

**统计分析页面图表类型**:
- 折线图: 销售趋势、用户增长
- 柱状图: 商品销售排行
- 饼图: 订单状态分布
- 数据卡片: 概览数据展示

**图表封装要点**:
- 响应式图表尺寸
- 主题配置统一(绿色主题)
- 数据更新自动刷新
- 支持图表导出

**绿色主题色值建议**:
- 主色调: #67C23A (Element Plus Success Green)
- 辅助色: #85CE61 (浅绿)
- 深色: #529B2E (深绿)
- 图表配色: ['#67C23A', '#85CE61', '#95D475', '#A4DD86', '#B3E698']

### 6.5 文件上传方案

**上传场景**:
- 商品图片上传(主图、详情图)
- 轮播图上传
- 商品批量导入(Excel)
- 商家资质上传

**技术选型**:
- 对接MinIO或阿里云OSS
- 前端直传(获取临时token)
- 图片压缩优化
- 上传进度展示

## 七、项目目录结构建议

基于Vue3 + Vite + Element Plus的标准目录结构:

```
admin/
├── .qoder/                    # Qoder配置目录
├── public/                    # 静态资源
│   └── favicon.ico
├── src/
│   ├── api/                   # API接口定义
│   │   ├── admin.js          # 管理员接口
│   │   ├── user.js           # 用户接口
│   │   ├── product.js        # 商品接口
│   │   ├── order.js          # 订单接口
│   │   ├── promotion.js      # 营销接口
│   │   ├── statistics.js     # 统计接口
│   │   ├── system.js         # 系统接口
│   │   ├── content.js        # 内容接口
│   │   └── finance.js        # 财务接口
│   ├── assets/               # 资源文件
│   │   ├── images/
│   │   ├── styles/
│   │   │   ├── index.scss    # 全局样式
│   │   │   ├── variables.scss # 样式变量(绿色主题)
│   │   │   ├── theme.scss    # 主题样式定义
│   │   │   └── mixins.scss   # 样式混入
│   │   └── icons/            # SVG图标
│   ├── components/           # 公共组件
│   │   ├── Table/            # 表格组件
│   │   ├── Form/             # 表单组件
│   │   ├── Upload/           # 上传组件
│   │   ├── Chart/            # 图表组件
│   │   ├── Breadcrumb/       # 面包屑
│   │   ├── Pagination/       # 分页
│   │   └── Permission/       # 权限组件
│   ├── directives/           # 自定义指令
│   │   └── permission.js     # 权限指令
│   ├── layout/               # 布局组件
│   │   ├── index.vue         # 主布局
│   │   ├── Sidebar.vue       # 侧边栏
│   │   ├── Header.vue        # 头部
│   │   ├── TagsView.vue      # 标签页
│   │   └── AppMain.vue       # 主内容区
│   ├── router/               # 路由配置
│   │   ├── index.js          # 路由入口
│   │   └── modules/          # 路由模块
│   ├── stores/               # Pinia状态管理
│   │   ├── user.js           # 用户状态
│   │   ├── app.js            # 应用状态
│   │   ├── permission.js     # 权限状态
│   │   └── dict.js           # 字典状态
│   ├── utils/                # 工具函数
│   │   ├── request.js        # Axios封装
│   │   ├── auth.js           # 认证工具
│   │   ├── permission.js     # 权限判断
│   │   ├── validate.js       # 表单验证
│   │   └── common.js         # 通用工具
│   ├── views/                # 页面视图
│   │   ├── login/            # 登录页
│   │   ├── dashboard/        # 首页仪表盘
│   │   ├── admin/            # 管理员管理
│   │   ├── user/             # 用户管理
│   │   ├── product/          # 商品管理
│   │   │   ├── list/
│   │   │   ├── detail/
│   │   │   ├── edit/
│   │   │   ├── category/
│   │   │   └── brand/
│   │   ├── order/            # 订单管理
│   │   ├── promotion/        # 营销管理
│   │   │   ├── coupon/
│   │   │   ├── seckill/
│   │   │   └── groupbuy/
│   │   ├── statistics/       # 统计分析
│   │   ├── system/           # 系统设置
│   │   │   ├── config/
│   │   │   ├── role/
│   │   │   ├── permission/
│   │   │   └── log/
│   │   ├── content/          # 内容管理
│   │   └── finance/          # 财务管理
│   ├── App.vue               # 根组件
│   └── main.js               # 入口文件
├── .env.development          # 开发环境变量
├── .env.production           # 生产环境变量
├── .gitignore
├── index.html
├── package.json
├── vite.config.js            # Vite配置
└── README.md
```

## 八、关键技术难点与解决方案

### 8.1 权限动态路由

**难点**: 根据用户权限动态生成路由和菜单

**解决方案**:
- 前端定义完整路由表(含权限标识)
- 登录后根据permissions过滤可访问路由
- 使用`router.addRoute`动态注册
- 刷新页面时从localStorage恢复路由

### 8.2 商品SKU管理

**难点**: 多规格商品SKU录入和管理复杂

**解决方案**:
- 规格属性动态配置(如颜色、尺码)
- SKU笛卡尔积自动生成
- 批量设置价格和库存
- 表格形式展示和编辑SKU

### 8.3 订单状态流转

**难点**: 订单状态流转复杂,操作多样

**解决方案**:
- 状态机管理订单状态
- 根据当前状态显示可执行操作
- 操作按钮权限控制
- 状态变更日志记录

### 8.4 数据统计图表

**难点**: 大量数据统计和图表渲染性能

**解决方案**:
- ECharts按需引入减小体积
- 图表数据懒加载
- 使用防抖优化数据更新
- 大数据量时后端聚合处理

### 8.5 Excel批量导入/导出

**难点**: Excel文件处理和数据校验

**解决方案**:
- 使用`xlsx`库处理Excel
- 提供模板下载功能
- 前端数据格式校验
- 后端批量入库事务处理
- 错误数据反馈机制

## 九、开发规范建议

### 9.1 命名规范

- **组件命名**: PascalCase (如 `UserList.vue`)
- **文件命名**: kebab-case (如 `user-list.vue`)
- **API函数**: camelCase (如 `getUserList`)
- **常量**: UPPER_SNAKE_CASE (如 `ORDER_STATUS`)

### 9.2 代码规范

- 使用ESLint + Prettier统一代码风格
- 遵循Vue3 Composition API最佳实践
- 组件拆分粒度合理(单一职责)
- 注释关键业务逻辑

### 9.3 Git提交规范

- feat: 新功能
- fix: 修复bug
- docs: 文档更新
- style: 代码格式调整
- refactor: 代码重构
- perf: 性能优化
- test: 测试相关
- chore: 构建/工具变动

## 十、开发阶段规划

### 阶段一: 基础框架搭建 (预计1周)

**目标**: 完成项目初始化和基础架构

**任务清单**:
- 项目初始化(Vite + Vue3 + Element Plus)
- 目录结构搭建
- Axios封装与接口模块划分
- 路由配置(静态路由)
- Pinia状态管理初始化
- 登录页面开发
- Layout布局开发
- 权限路由守卫

### 阶段二: 核心功能开发 (预计3-4周)

**目标**: 完成核心业务功能

**优先级P0功能**:
- 首页仪表盘(数据概览)
- 管理员管理(CRUD)
- 用户管理(列表、详情、状态管理)
- 商品管理(列表、添加/编辑、上下架)
- 订单管理(列表、详情、发货)

**优先级P1功能**:
- 商品分类管理(树形结构)
- 优惠券管理
- 统计分析(销售趋势图表)
- 角色权限管理

### 阶段三: 辅助功能开发 (预计1-2周)

**目标**: 完善辅助功能

**功能清单**:
- 秒杀活动管理
- 拼团活动管理
- 轮播图管理
- 公告管理
- 财务管理
- 操作日志查询
- 系统配置

### 阶段四: 优化与测试 (预计1周)

**目标**: 性能优化和全面测试

**任务清单**:
- 代码优化和重构
- 组件抽象和复用
- 性能优化(懒加载、缓存)
- 浏览器兼容性测试
- 功能测试
- 权限测试
- 修复bug

## 十一、环境配置要点

### 11.1 开发环境变量 (.env.development)

```
VITE_APP_TITLE=拼豆商城管理端
VITE_API_BASE_URL=http://localhost:8080
VITE_UPLOAD_URL=http://localhost:9000
```

### 11.2 生产环境变量 (.env.production)

```
VITE_APP_TITLE=拼豆商城管理端
VITE_API_BASE_URL=https://api.pindoumall.com
VITE_UPLOAD_URL=https://cdn.pindoumall.com
```

### 11.3 Vite配置关键点

- 配置代理解决跨域问题(开发环境)
- 配置路径别名(@指向src)
- 配置打包优化(代码分割、gzip压缩)
- 配置Element Plus按需引入
- 配置Element Plus主题色(绿色主题覆盖)

## 十二、对接后端注意事项

### 12.1 接口调用规范

- 所有请求统一通过Axios实例
- 请求拦截器添加token
- 响应拦截器统一错误处理
- 接口超时时间设置(建议10秒)

### 12.2 错误处理

- 401状态码: 清除token,跳转登录
- 403状态码: 提示无权限
- 500状态码: 提示服务器错误
- 网络错误: 提示网络异常

### 12.3 数据格式约定

- 日期时间格式统一(YYYY-MM-DD HH:mm:ss)
- 金额单位统一(元,保留两位小数)
- 分页参数统一(pageNum, pageSize)
- 列表响应统一(total, list)

## 十三、UI设计规范

### 13.1 绿色主题设计

**主题定位**: 清新、自然、环保的绿色系设计风格

**色彩规范**:

| 色彩用途 | 色值 | 说明 |
|---------|------|------|
| 主色调 | #67C23A | 品牌主绿色,用于主要按钮、链接 |
| 辅助色 | #85CE61 | 浅绿色,用于次要按钮、标签 |
| 深色调 | #529B2E | 深绿色,用于hover状态、强调 |
| 成功提示 | #67C23A | 操作成功反馈 |
| 警告提示 | #E6A23C | Element Plus默认警告色 |
| 错误提示 | #F56C6C | Element Plus默认错误色 |
| 信息提示 | #909399 | Element Plus默认信息色 |
| 背景色 | #F0F9FF | 浅绿色系背景 |
| 边框色 | #DCDFE6 | Element Plus默认边框色 |

**Element Plus主题定制**:
```
// variables.scss
$--color-primary: #67C23A;
$--color-success: #67C23A;
$--color-primary-light-1: #75C947;
$--color-primary-light-2: #83CF54;
$--color-primary-light-3: #92D561;
$--color-primary-light-4: #A0DC6E;
$--color-primary-light-5: #AEE27B;
$--color-primary-light-6: #BCE988;
$--color-primary-light-7: #CAEF95;
$--color-primary-light-8: #D9F5A2;
$--color-primary-light-9: #E7FCAF;
```

### 13.2 组件样式规范

**按钮样式**:
- 主要操作: 绿色实心按钮
- 次要操作: 绿色边框按钮
- 危险操作: 红色按钮(保留Element Plus默认)

**表格样式**:
- 表头背景: 浅绿色(#F0F9FF)
- 行悬停: 浅绿色高亮(#F5FAF7)
- 选中行: 绿色边框标识

**侧边栏样式**:
- 选中菜单项: 绿色背景(#67C23A)
- 菜单项悬停: 浅绿色背景(#F0F9FF)
- 图标颜色: 绿色系

**卡片样式**:
- 数据卡片边框: 浅绿色点缀
- 卡片标题: 绿色左边框强调
- 卡片阴影: 淡绿色投影

**图表配色**:
- 使用绿色系渐变配色方案
- 主图表: #67C23A为主色
- 多系列图表: ['#67C23A', '#85CE61', '#95D475', '#A4DD86', '#B3E698']

### 13.3 布局设计

**整体布局**:
- 顶部导航栏: 白色背景 + 绿色logo
- 左侧菜单栏: 深色背景(#304156) + 绿色选中态
- 主内容区: 白色背景 + 浅绿色装饰

**页面间距**:
- 卡片间距: 20px
- 表单项间距: 20px
- 内容区padding: 20px

**圆角规范**:
- 按钮圆角: 4px
- 卡片圆角: 4px
- 输入框圆角: 4px

### 13.4 图标设计

**图标风格**: 线性图标为主,搭配绿色系填充

**图标来源**:
- Element Plus内置图标
- 自定义SVG图标(绿色系)

**使用规范**:
- 菜单图标: 16px
- 按钮图标: 14px
- 操作图标: 18px

## 十四、Docker 部署方案

### 14.1 Docker 配置文件

**Dockerfile (多阶段构建)**:
- 阶段1: 使用 Node.js 18 构建项目
- 阶段2: 使用 Nginx 提供静态文件服务
- 优化: Alpine Linux 基础镜像,减小体积

**核心配置**:
```dockerfile
FROM node:18-alpine as build-stage
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:stable-alpine as production-stage
COPY --from=build-stage /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### 14.2 Nginx 配置

**nginx.conf 功能**:
- ✅ Gzip 压缩优化
- ✅ 静态资源缓存(1年)
- ✅ API 反向代理到后端
- ✅ SPA 路由支持
- ✅ 安全头部设置
- ✅ 错误页面处理

**API 代理配置**:
```nginx
location /admin/ {
    proxy_pass http://backend-api:8080;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
}
```

### 14.3 Docker Compose 编排

**服务架构**:
```
admin-web (前端)      :3000 → 80
backend-api (后端)    :8080
mysql (数据库)        :3306
redis (缓存)          :6379
nginx-proxy (代理)    :80/443
```

**服务依赖关系**:
```
admin-web → backend-api → mysql + redis
```

**数据持久化**:
- MySQL 数据: `mysql-data` 卷
- Redis 数据: `redis-data` 卷

### 14.4 部署流程

**开发环境**:
```bash
npm install
npm run dev
```

**生产环境**:
```bash
# 单独部署
docker build -t pindou-admin:latest .
docker run -d -p 3000:80 pindou-admin:latest

# 完整系统部署
docker-compose up -d
```

### 14.5 性能优化

**构建优化**:
- 代码分割(Element Plus、ECharts、Vue vendor)
- Terser 压缩(移除 console 和 debugger)
- 资源压缩

**运行优化**:
- Nginx Gzip 压缩
- 静态资源长期缓存
- HTTP/2 支持
- 连接池复用

**镜像优化**:
- 多阶段构建(最终镜像约30MB)
- .dockerignore 排除不必要文件
- Alpine Linux 基础镜像
- 合并 RUN 命令

### 14.6 监控与运维

**日志管理**:
```bash
# 查看容器日志
docker-compose logs -f admin-web

# 查看所有服务日志
docker-compose logs -f
```

**健康检查**:
```bash
# 检查服务状态
docker-compose ps

# 健康端点
curl http://localhost:3000/
```

**数据备份**:
```bash
# MySQL 备份
docker exec pindou-mysql mysqldump -u root -p pindou_mall > backup.sql

# Redis 备份
docker exec pindou-redis redis-cli --rdb /data/dump.rdb
```

### 14.7 CI/CD 集成

**GitLab CI 示例**:
```yaml
stages:
  - build
  - deploy

build:
  stage: build
  script:
    - docker build -t pindou-admin:$CI_COMMIT_SHA .
    - docker push pindou-admin:$CI_COMMIT_SHA

deploy:
  stage: deploy
  script:
    - docker-compose pull
    - docker-compose up -d
  only:
    - main
```

## 十五、安全性考虑

### 15.1 认证安全

- Token存储加密
- Token过期自动刷新
- 敏感操作二次验证
- 登录失败次数限制

### 15.2 数据安全

- XSS防护(输入过滤,输出转义)
- CSRF防护(token验证)
- 敏感数据脱敏显示(手机号、身份证)
- HTTPS传输加密

### 15.3 操作安全

- 重要操作二次确认
- 批量操作限制数量
- 操作日志记录
- 异常操作告警
