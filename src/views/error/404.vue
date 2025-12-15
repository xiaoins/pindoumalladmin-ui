<template>
  <div class="error-page">
    <div class="error-content">
      <el-icon class="error-icon"><Warning /></el-icon>
      <div class="error-title">404</div>
      <div class="error-subtitle">抱歉,您访问的页面不存在</div>
      <el-button type="primary" @click="goHome">返回首页</el-button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function goHome() {
  router.push('/')
}
</script>

<style lang="scss" scoped>
.error-page {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

  .error-content {
    text-align: center;
    color: #fff;

    .error-icon {
      font-size: 120px;
      margin-bottom: 20px;
    }

    .error-title {
      font-size: 72px;
      font-weight: bold;
      margin-bottom: 10px;
    }

    .error-subtitle {
      font-size: 20px;
      margin-bottom: 30px;
    }
  }
}
</style>
