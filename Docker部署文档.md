# 拼豆商城管理端 - Docker部署文档

## 部署架构

### 服务组件

```
┌─────────────────────────────────────────────────────────┐
│                   Nginx 反向代理                         │
│                 (80/443端口)                             │
└────────────────┬────────────────────────────────────────┘
                 │
      ┌──────────┴──────────┐
      │                     │
┌─────▼─────┐        ┌─────▼─────┐
│  前端管理端 │        │  后端API  │
│  (Vue3)   │        │ (Spring)  │
│  :3000    │        │  :8080    │
└───────────┘        └─────┬─────┘
                           │
                ┌──────────┴──────────┐
                │                     │
          ┌─────▼─────┐        ┌─────▼─────┐
          │   MySQL   │        │   Redis   │
          │   :3306   │        │   :6379   │
          └───────────┘        └───────────┘
```

## 快速开始

### 1. 单独部署前端

```bash
# 构建镜像
docker build -t pindou-admin:latest .

# 运行容器
docker run -d \
  --name pindou-admin \
  -p 3000:80 \
  pindou-admin:latest
```

访问: http://localhost:3000

### 2. 使用 Docker Compose 部署完整系统

```bash
# 启动所有服务
docker-compose up -d

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down

# 停止并删除数据卷
docker-compose down -v
```

## 环境配置

### 开发环境

1. 修改 `.env.development`:
```bash
VITE_APP_TITLE=拼豆商城管理端
VITE_API_BASE_URL=http://localhost:8080
VITE_UPLOAD_URL=http://localhost:9000
```

2. 本地开发:
```bash
npm run dev
```

### 生产环境

1. 修改 `.env.production`:
```bash
VITE_APP_TITLE=拼豆商城管理端
VITE_API_BASE_URL=https://api.pindoumall.com
VITE_UPLOAD_URL=https://cdn.pindoumall.com
```

2. 构建生产版本:
```bash
npm run build
```

## Docker 配置说明

### Dockerfile 多阶段构建

```dockerfile
# 阶段1: 构建
FROM node:18-alpine as build-stage
- 使用轻量级 Alpine Linux
- 安装依赖并构建项目

# 阶段2: 生产
FROM nginx:stable-alpine as production-stage
- 使用 Nginx 提供静态文件服务
- 复制构建产物到 Nginx
```

### Nginx 配置要点

**nginx.conf** 配置:
- ✅ Gzip 压缩
- ✅ 静态资源缓存(1年)
- ✅ API 反向代理
- ✅ SPA 路由支持
- ✅ 安全头部设置

### Docker Compose 服务

| 服务 | 镜像 | 端口 | 说明 |
|------|------|------|------|
| admin-web | 自构建 | 3000:80 | 前端管理端 |
| backend-api | 自定义 | 8080 | 后端API服务 |
| mysql | mysql:8.0 | 3306 | MySQL数据库 |
| redis | redis:7-alpine | 6379 | Redis缓存 |
| nginx-proxy | nginx:alpine | 80/443 | 反向代理(可选) |

## 部署流程

### 开发环境部署

```bash
# 1. 克隆代码
git clone https://github.com/your-org/pindou-admin.git
cd pindou-admin

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev
```

### 测试环境部署

```bash
# 1. 构建Docker镜像
docker build -t pindou-admin:test .

# 2. 运行容器
docker run -d \
  --name pindou-admin-test \
  -p 3000:80 \
  -e NODE_ENV=production \
  pindou-admin:test

# 3. 验证部署
curl http://localhost:3000
```

### 生产环境部署

#### 方案一: Docker Compose (推荐)

```bash
# 1. 上传项目文件到服务器
scp -r . user@server:/opt/pindou-admin/

# 2. 登录服务器
ssh user@server

# 3. 进入项目目录
cd /opt/pindou-admin/

# 4. 启动服务
docker-compose up -d

# 5. 查看状态
docker-compose ps
```

#### 方案二: Kubernetes 部署

创建 Kubernetes 配置文件 (待完善):
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: pindou-admin
spec:
  replicas: 3
  selector:
    matchLabels:
      app: pindou-admin
  template:
    metadata:
      labels:
        app: pindou-admin
    spec:
      containers:
      - name: admin
        image: pindou-admin:latest
        ports:
        - containerPort: 80
```

## 运维命令

### 容器管理

```bash
# 查看容器状态
docker ps

# 查看容器日志
docker logs -f pindou-admin

# 进入容器
docker exec -it pindou-admin sh

# 重启容器
docker restart pindou-admin

# 停止容器
docker stop pindou-admin

# 删除容器
docker rm pindou-admin
```

### 镜像管理

```bash
# 查看镜像
docker images

# 删除镜像
docker rmi pindou-admin:latest

# 清理未使用的镜像
docker image prune -a

# 推送镜像到仓库
docker tag pindou-admin:latest registry.example.com/pindou-admin:latest
docker push registry.example.com/pindou-admin:latest
```

### 数据备份

```bash
# 备份MySQL数据
docker exec pindou-mysql mysqldump -u root -p pindou_mall > backup.sql

# 恢复MySQL数据
docker exec -i pindou-mysql mysql -u root -p pindou_mall < backup.sql

# 备份Redis数据
docker exec pindou-redis redis-cli --rdb /data/dump.rdb
```

## 性能优化

### 1. 构建优化

```javascript
// vite.config.js
export default {
  build: {
    // 代码分割
    rollupOptions: {
      output: {
        manualChunks: {
          'element-plus': ['element-plus'],
          'echarts': ['echarts'],
          'vue-vendor': ['vue', 'vue-router', 'pinia']
        }
      }
    },
    // 压缩配置
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    }
  }
}
```

### 2. Nginx 优化

- ✅ 启用 Gzip 压缩
- ✅ 静态资源缓存
- ✅ HTTP/2 支持
- ✅ 连接池复用

### 3. Docker 优化

- ✅ 使用多阶段构建减小镜像体积
- ✅ 使用 .dockerignore 排除不必要文件
- ✅ 使用 Alpine Linux 基础镜像
- ✅ 合并 RUN 命令减少镜像层数

## 监控与日志

### 日志查看

```bash
# 查看前端容器日志
docker-compose logs -f admin-web

# 查看后端API日志
docker-compose logs -f backend-api

# 查看所有服务日志
docker-compose logs -f
```

### 健康检查

```bash
# 检查服务健康状态
curl http://localhost:3000/
curl http://localhost:8080/actuator/health
```

## 常见问题

### 1. 容器无法启动

**问题**: 容器启动后立即退出
**解决**: 
```bash
# 查看容器日志
docker logs pindou-admin

# 检查配置文件
docker exec -it pindou-admin sh
cat /etc/nginx/conf.d/default.conf
```

### 2. API 请求失败

**问题**: 前端无法访问后端API
**解决**:
- 检查后端服务是否启动
- 检查 nginx.conf 代理配置
- 检查网络连接

### 3. 构建失败

**问题**: Docker 构建过程中报错
**解决**:
```bash
# 清理构建缓存
docker builder prune

# 重新构建
docker build --no-cache -t pindou-admin:latest .
```

## 安全建议

### 1. 环境变量保护

- 不要在代码中硬编码敏感信息
- 使用 Docker secrets 管理密码
- 定期更换密钥

### 2. 网络安全

- 使用 HTTPS (配置 SSL 证书)
- 限制容器间通信
- 配置防火墙规则

### 3. 镜像安全

- 定期更新基础镜像
- 扫描镜像漏洞
- 使用官方镜像

## CI/CD 集成

### GitLab CI 示例

```yaml
# .gitlab-ci.yml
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

## 扩展阅读

- [Docker 官方文档](https://docs.docker.com/)
- [Docker Compose 文档](https://docs.docker.com/compose/)
- [Nginx 配置指南](https://nginx.org/en/docs/)
- [Vue.js 部署指南](https://vuejs.org/guide/best-practices/production-deployment.html)

---

**文档版本**: v1.0  
**最后更新**: 2024-12-15  
**维护团队**: PinDou Mall DevOps Team
