<template>
  <div class="login-container">
    <!-- 背景装饰圆 -->
    <div class="bg-decoration">
      <div class="circle circle-1"></div>
      <div class="circle circle-2"></div>
      <div class="circle circle-3"></div>
      <div class="circle circle-4"></div>
      <div class="circle circle-5"></div>
      <div class="circle circle-6"></div>
      <div class="circle circle-7"></div>
      <div class="circle circle-8"></div>
    </div>
    
    <!-- 主内容区 -->
    <div class="login-wrapper">
      <!-- 卡片背后的装饰圆 -->
      <div class="card-decoration">
        <div class="card-circle card-circle-1"></div>
        <div class="card-circle card-circle-2"></div>
        <div class="card-circle card-circle-3"></div>
        <div class="card-circle card-circle-4"></div>
        <div class="card-circle card-circle-5"></div>
        <div class="card-circle card-circle-6"></div>
      </div>
      
      <!-- 左侧品牌区 -->
      <div class="brand-section">
        <div class="brand-content">
          <div class="logo-area">
            <img src="/pindou-removebg-preview.svg" class="logo" alt="拼豆商城" />
            <div class="brand-text">
              <h1>电商管理后台</h1>
              <p class="brand-subtitle">PINDOU MALL ADMIN</p>
            </div>
          </div>
          <div class="slogan">
            <h2>高效管理，轻松运营</h2>
          </div>
        </div>
      </div>
      
      <!-- 右侧登录区 -->
      <div class="login-section">
        <div class="login-card">
          <h2 class="login-title">登录</h2>
          
          <el-form
            ref="loginFormRef"
            :model="loginForm"
            :rules="loginRules"
            class="login-form"
            autocomplete="on"
          >
            <el-form-item prop="username">
              <el-input
                ref="usernameRef"
                v-model="loginForm.username"
                placeholder="用户名高效管理人轻松输入下面："
                name="username"
                type="text"
                tabindex="1"
                autocomplete="on"
                size="large"
              />
            </el-form-item>

            <el-form-item prop="password">
              <el-input
                v-model="loginForm.password"
                :type="passwordType"
                placeholder="密码"
                name="password"
                tabindex="2"
                autocomplete="on"
                size="large"
                @keyup.enter="handleLogin"
              >
                <template #suffix>
                  <el-icon class="show-pwd" @click="showPwd">
                    <View v-if="passwordType === 'password'" />
                    <Hide v-else />
                  </el-icon>
                </template>
              </el-input>
            </el-form-item>

            <el-button
              :loading="loading"
              type="primary"
              class="login-btn"
              @click.prevent="handleLogin"
            >
              <span>登录</span>
            </el-button>
          </el-form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const loginFormRef = ref(null)
const usernameRef = ref(null)
const loading = ref(false)
const passwordType = ref('password')

const loginForm = reactive({
  username: 'admin',
  password: 'admin123'
})

const loginRules = {
  username: [{ required: true, trigger: 'blur', message: '请输入用户名' }],
  password: [{ required: true, trigger: 'blur', message: '请输入密码' }]
}

function showPwd() {
  if (passwordType.value === 'password') {
    passwordType.value = ''
  } else {
    passwordType.value = 'password'
  }
}

async function handleLogin() {
  const valid = await loginFormRef.value.validate().catch(() => false)
  if (!valid) return
  
  loading.value = true
  try {
    await userStore.login(loginForm)
    ElMessage.success('登录成功')
    
    const redirect = route.query.redirect || '/'
    console.log('[Login] 登录成功，跳转到:', redirect)
    
    // 使用 replace 而不是 push，避免历史记录问题
    await router.replace(redirect)
    console.log('[Login] 跳转完成')
  } catch (error) {
    console.error('[Login] 登录失败:', error)
    ElMessage.error(error.message || '登录失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  if (loginForm.username === '') {
    usernameRef.value.focus()
  }
})
</script>

<style lang="scss" scoped>
// 绿色主题色
$primary-color: #18BC7B;
$primary-dark: #14A66D;
$primary-light: #3ED495;

.login-container {
  min-height: 100vh;
  width: 100%;
  background: linear-gradient(135deg, #18BC7B 0%, #14A66D 50%, #108C5A 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

// 背景装饰圆 - 添加动画效果
.bg-decoration {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  pointer-events: none;
  overflow: hidden;
  
  .circle {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
  }
  
  .circle-1 {
    width: 300px;
    height: 300px;
    top: -100px;
    left: -100px;
    animation: float1 8s ease-in-out infinite;
  }
  
  .circle-2 {
    width: 200px;
    height: 200px;
    top: 50%;
    right: -50px;
    animation: float2 6s ease-in-out infinite;
  }
  
  .circle-3 {
    width: 400px;
    height: 400px;
    bottom: -150px;
    left: 20%;
    animation: float3 10s ease-in-out infinite;
  }
  
  .circle-4 {
    width: 250px;
    height: 250px;
    top: 20%;
    right: 15%;
    animation: float4 7s ease-in-out infinite;
  }
  
  .circle-5 {
    width: 180px;
    height: 180px;
    top: 10%;
    left: 10%;
    animation: float5 9s ease-in-out infinite;
  }
  
  .circle-6 {
    width: 120px;
    height: 120px;
    bottom: 20%;
    right: 25%;
    animation: float6 5s ease-in-out infinite;
  }
  
  .circle-7 {
    width: 350px;
    height: 350px;
    top: 60%;
    left: -80px;
    animation: float7 11s ease-in-out infinite;
  }
  
  .circle-8 {
    width: 150px;
    height: 150px;
    bottom: 10%;
    right: 5%;
    animation: float8 6.5s ease-in-out infinite;
  }
}

// 圆形浮动动画
@keyframes float1 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.08;
  }
  50% {
    transform: translate(30px, 20px) scale(1.1);
    opacity: 0.12;
  }
}

@keyframes float2 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.08;
  }
  50% {
    transform: translate(-20px, -30px) scale(1.15);
    opacity: 0.1;
  }
}

@keyframes float3 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.08;
  }
  50% {
    transform: translate(40px, -20px) scale(1.05);
    opacity: 0.15;
  }
}

@keyframes float4 {
  0%, 100% {
    transform: translate(0, 0) scale(1) rotate(0deg);
    opacity: 0.08;
  }
  50% {
    transform: translate(-25px, 35px) scale(1.1) rotate(10deg);
    opacity: 0.12;
  }
}

@keyframes float5 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.06;
  }
  50% {
    transform: translate(20px, -25px) scale(1.15);
    opacity: 0.1;
  }
}

@keyframes float6 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.1;
  }
  50% {
    transform: translate(-15px, 20px) scale(1.2);
    opacity: 0.15;
  }
}

@keyframes float7 {
  0%, 100% {
    transform: translate(0, 0) scale(1) rotate(0deg);
    opacity: 0.05;
  }
  50% {
    transform: translate(50px, -30px) scale(1.08) rotate(-5deg);
    opacity: 0.1;
  }
}

@keyframes float8 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.08;
  }
  50% {
    transform: translate(-30px, -20px) scale(1.12);
    opacity: 0.12;
  }
}

// 主内容区
.login-wrapper {
  display: flex;
  width: 900px;
  min-height: 500px;
  border-radius: 20px;
  overflow: visible;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
  position: relative;
  z-index: 1;
}

// 卡片背后的装饰圆 - 扩散到整个页面
.card-decoration {
  position: fixed;
  width: 100vw;
  height: 100vh;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 2;
  
  .card-circle {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.12);
    transition: opacity 0.4s ease;
  }
  
  .card-circle-1 {
    width: 280px;
    height: 280px;
    top: -80px;
    left: 5%;
    background: rgba(255, 255, 255, 0.1);
    animation: cardFloat1 12s ease-in-out infinite;
  }
  
  .card-circle-2 {
    width: 200px;
    height: 200px;
    top: 15%;
    right: 8%;
    background: rgba(255, 255, 255, 0.08);
    animation: cardFloat2 10s ease-in-out infinite;
  }
  
  .card-circle-3 {
    width: 320px;
    height: 320px;
    bottom: -100px;
    left: 15%;
    background: rgba(255, 255, 255, 0.1);
    animation: cardFloat3 14s ease-in-out infinite;
  }
  
  .card-circle-4 {
    width: 180px;
    height: 180px;
    bottom: 10%;
    right: 5%;
    background: rgba(255, 255, 255, 0.12);
    animation: cardFloat4 9s ease-in-out infinite;
  }
  
  .card-circle-5 {
    width: 150px;
    height: 150px;
    top: 60%;
    left: -50px;
    background: rgba(255, 255, 255, 0.08);
    animation: cardFloat5 11s ease-in-out infinite;
  }
  
  .card-circle-6 {
    width: 220px;
    height: 220px;
    top: 5%;
    right: 25%;
    background: rgba(255, 255, 255, 0.1);
    animation: cardFloat6 13s ease-in-out infinite;
  }
}

@keyframes cardFloat1 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(60px, 40px) scale(1.1);
  }
  50% {
    transform: translate(30px, 80px) scale(0.95);
  }
  75% {
    transform: translate(-40px, 30px) scale(1.05);
  }
}

@keyframes cardFloat2 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(-50px, 60px) scale(1.15);
  }
  50% {
    transform: translate(-80px, 20px) scale(1);
  }
  75% {
    transform: translate(-30px, -40px) scale(1.1);
  }
}

@keyframes cardFloat3 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(80px, -50px) scale(1.08);
  }
  50% {
    transform: translate(120px, -20px) scale(0.98);
  }
  75% {
    transform: translate(40px, 30px) scale(1.12);
  }
}

@keyframes cardFloat4 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(-70px, -50px) scale(1.2);
  }
  50% {
    transform: translate(-40px, -80px) scale(1.05);
  }
  75% {
    transform: translate(30px, -30px) scale(1.15);
  }
}

@keyframes cardFloat5 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(50px, -40px) scale(1.1);
  }
  50% {
    transform: translate(80px, 20px) scale(1.2);
  }
  75% {
    transform: translate(30px, 60px) scale(1.05);
  }
}

@keyframes cardFloat6 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(-60px, 50px) scale(1.08);
  }
  50% {
    transform: translate(40px, 70px) scale(0.95);
  }
  75% {
    transform: translate(80px, 20px) scale(1.12);
  }
}

// 左侧品牌区 - 白色背景
.brand-section {
  width: 40%;
  background: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    width: 150px;
    height: 150px;
    border-radius: 50%;
    background: rgba(24, 188, 123, 0.05);
    top: 20px;
    right: -50px;
  }
  
  &::after {
    content: '';
    position: absolute;
    width: 100px;
    height: 100px;
    border-radius: 50%;
    background: rgba(24, 188, 123, 0.05);
    bottom: 40px;
    left: 20px;
  }
}

.brand-content {
  text-align: center;
  color: #18BC7B;
  position: relative;
  z-index: 1;
}

.logo-area {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 60px;
  
  .logo {
    width: 50px;
    height: 50px;
    object-fit: contain;
    margin-right: 12px;
  }
  
  .brand-text {
    text-align: left;
    
    h1 {
      font-size: 24px;
      font-weight: bold;
      margin: 0;
      letter-spacing: 2px;
      color: #18BC7B;
    }
    
    .brand-subtitle {
      font-size: 10px;
      opacity: 0.7;
      margin: 4px 0 0;
      letter-spacing: 1px;
      color: #14A66D;
    }
  }
}

.slogan {
  h2 {
    font-size: 28px;
    font-weight: bold;
    margin: 0;
    letter-spacing: 4px;
    color: #18BC7B;
  }
}

// 右侧登录区 - 绿色背景
.login-section {
  width: 60%;
  background: linear-gradient(180deg, #18BC7B 0%, #14A66D 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
    top: 30px;
    left: -40px;
    animation: sectionFloat1 5s ease-in-out infinite;
  }
  
  &::after {
    content: '';
    position: absolute;
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
    bottom: 50px;
    right: 30px;
    animation: sectionFloat2 4s ease-in-out infinite;
  }
}

@keyframes sectionFloat1 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(15px, 10px) scale(1.1);
  }
}

@keyframes sectionFloat2 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(-10px, -15px) scale(1.15);
  }
}

.login-card {
  width: 100%;
  max-width: 360px;
  position: relative;
  z-index: 1;
}

.login-title {
  font-size: 28px;
  font-weight: bold;
  color: #fff;
  text-align: center;
  margin: 0 0 40px;
}

.login-form {
  :deep(.el-form-item) {
    margin-bottom: 24px;
  }
  
  :deep(.el-input__wrapper) {
    border-radius: 8px;
    box-shadow: none;
    border: 2px solid rgba(255, 255, 255, 0.3);
    background: rgba(255, 255, 255, 0.95);
    padding: 4px 15px;
    transition: all 0.3s;
    
    &:hover {
      border-color: rgba(255, 255, 255, 0.6);
    }
    
    &.is-focus {
      border-color: #fff;
      box-shadow: none;
    }
  }
  
  :deep(.el-input__inner) {
    height: 44px;
    font-size: 15px;
    
    &::placeholder {
      color: #bbb;
    }
  }
}

.show-pwd {
  cursor: pointer;
  color: #999;
  
  &:hover {
    color: $primary-color;
  }
}

.login-btn {
  width: 100%;
  height: 50px;
  font-size: 18px;
  font-weight: bold;
  border-radius: 10px;
  background: #fff;
  border: none;
  color: #18BC7B;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 20px;
  transition: all 0.3s;
  
  &:hover {
    background: rgba(255, 255, 255, 0.9);
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
    color: #14A66D;
  }
}

// 响应式适配
@media (max-width: 768px) {
  .login-wrapper {
    flex-direction: column;
    width: 90%;
    max-width: 400px;
  }
  
  .brand-section {
    width: 100%;
    padding: 30px;
    
    .logo-area {
      margin-bottom: 20px;
    }
    
    .slogan h2 {
      font-size: 20px;
    }
  }
  
  .login-section {
    width: 100%;
    padding: 40px 30px;
  }
}
</style>