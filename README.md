# 拼豆商城管理端

> 基于 Vue 3 + Vite + Element Plus 的电商管理后台系统

## 项目简介

拼豆商城(PinDou Mall)管理端是一个现代化的电商后台管理系统,采用绿色主题设计,提供完整的商城后台管理功能。

## 项目文档

- [README.md](./README.md) - 项目说明
- [开发指南.md](./开发指南.md) - 详细开发指南
- [项目开发计划.md](./项目开发计划.md) - 完整开发计划
- [Docker部署文档.md](./Docker部署文档.md) - Docker部署指南
- [项目启动验证.md](./项目启动验证.md) - 启动验证清单
- [API接口文档-管理端.md](./API接口文档-管理端.md) - 后端接口文档

## 技术亮点

- 🎨 **绿色主题设计** - 清新自然的绿色系UI
- 🚀 **Vite构建** - 极速开发体验
- 📦 **按需引入** - Element Plus自动按需导入
- 🔐 **权限系统** - 完善的路由和按钮级权限控制
- 📊 **数据可视化** - ECharts图表,绿色主题配色
- 🐳 **Docker部署** - 多阶段构建,镜像体积小
- 📱 **响应式设计** - 适配不同屏幕尺寸

## 功能特性

### 核心功能
- ✅ 管理员登录与权限管理
- ✅ 用户管理(列表、详情、状态控制)
- ✅ 商品管理(CRUD、分类、品牌)
- ✅ 订单管理(列表、详情、发货、退款)
- ✅ 营销管理(优惠券、秒杀、拼团)
- ✅ 统计分析(数据概览、趋势图表)
- ✅ 系统设置(配置、角色、权限)
- ✅ 内容管理(轮播图、公告)
- ✅ 财务管理(提现审核、对账单)

### 技术特性
- 🎨 绿色主题UI设计
- 🔐 完善的权限控制体系
- 📱 响应式布局设计
- 📊 ECharts数据可视化
- 🚀 Vite极速开发体验
- 📦 Element Plus按需引入
- 🎯 TypeScript类型支持(可选)

## 界面预览

### 登录页面

![登录页面](login.png)

### 管理后台

![管理后台](backend.png)

## 快速开始

### 开发模式

#### 安装依赖

```bash
npm install
```

#### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

### 生产构建

```bash
npm run build
```

### 预览构建

```bash
npm run preview
```

### Docker 部署

#### 单独部署前端

```bash
# 构建镜像
docker build -t pindou-admin:latest .

# 运行容器
docker run -d -p 3000:80 pindou-admin:latest
```

#### 使用 Docker Compose 部署完整系统

```bash
# 启动所有服务(前端、后端、数据库、Redis)
docker-compose up -d

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

详细部署文档请查看: [Docker部署文档.md](./Docker部署文档.md)

## 项目结构

```
admin/
├── public/                 # 静态资源
├── src/
│   ├── api/               # API接口
│   ├── assets/            # 资源文件
│   │   ├── images/       
│   │   ├── styles/       # 样式文件
│   │   └── icons/        # 图标
│   ├── components/        # 公共组件
│   ├── directives/        # 自定义指令
│   ├── layout/            # 布局组件
│   ├── router/            # 路由配置
│   ├── stores/            # Pinia状态管理
│   ├── utils/             # 工具函数
│   ├── views/             # 页面视图
│   ├── App.vue            # 根组件
│   └── main.js            # 入口文件
├── .env.development       # 开发环境变量
├── .env.production        # 生产环境变量
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 开发规范

### 命名规范
- 组件命名: PascalCase (如 UserList.vue)
- 文件命名: kebab-case (如 user-list.vue)
- API函数: camelCase (如 getUserList)
- 常量: UPPER_SNAKE_CASE (如 ORDER_STATUS)

### Git提交规范
- feat: 新功能
- fix: 修复bug
- docs: 文档更新
- style: 代码格式调整
- refactor: 代码重构
- perf: 性能优化
- test: 测试相关
- chore: 构建/工具变动

## 主题配置

项目采用绿色主题设计,主色调为 `#67C23A`

可在 `src/assets/styles/variables.scss` 中自定义主题色

## 浏览器支持

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

## 许可证

MIT

## 联系方式

- 项目负责人: PinDou Mall Team
- 文档版本: v1.0
- 最后更新: 2024-12-15
