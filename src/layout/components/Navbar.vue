<template>
  <div class="navbar">
    <hamburger
      :is-active="appStore.sidebar.opened"
      class="hamburger-container"
      @toggle-click="toggleSideBar"
    />
    
    <div class="right-menu">
      <!-- 搜索框 -->
      <el-input
        v-model="searchText"
        placeholder="搜索..."
        class="search-input"
        :prefix-icon="Search"
        clearable
      />
      
      <!-- 通知铃铛 -->
      <el-badge :value="3" class="notification-badge">
        <el-icon class="nav-icon"><Bell /></el-icon>
      </el-badge>
      
      <!-- 设置图标 -->
      <el-icon class="nav-icon"><Setting /></el-icon>
      
      <!-- 用户头像 -->
      <el-dropdown class="avatar-container" trigger="click">
        <div class="avatar-wrapper">
          <el-avatar :size="36" class="user-avatar">
            <img src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png" alt="avatar" />
          </el-avatar>
          <span class="user-name">{{ userStore.realName || '发布Aa' }}</span>
          <el-icon class="arrow-icon"><CaretBottom /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="handleUpdatePassword">
              <el-icon><EditPen /></el-icon>
              修改密码
            </el-dropdown-item>
            <el-dropdown-item divided @click="handleLogout">
              <el-icon><SwitchButton /></el-icon>
              退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import { Search, Bell, Setting } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useAppStore } from '@/stores/app'
import Hamburger from '@/components/Hamburger/index.vue'

const router = useRouter()
const userStore = useUserStore()
const appStore = useAppStore()

const searchText = ref('')

function toggleSideBar() {
  appStore.toggleSidebar()
}

function handleUpdatePassword() {
  ElMessageBox.prompt('请输入新密码', '修改密码', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputType: 'password'
  }).then(({ value }) => {
    // TODO: 调用修改密码接口
    console.log('新密码:', value)
  })
}

function handleLogout() {
  ElMessageBox.confirm('确定要退出登录吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    userStore.logout()
    router.push('/login')
  })
}
</script>

<style lang="scss" scoped>
.navbar {
  height: 50px;
  overflow: hidden;
  position: relative;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;

  .hamburger-container {
    line-height: 46px;
    height: 100%;
    float: left;
    cursor: pointer;
    transition: background 0.3s;
    -webkit-tap-highlight-color: transparent;

    &:hover {
      background: rgba(0, 0, 0, 0.025);
    }
  }

  .right-menu {
    height: 100%;
    display: flex;
    align-items: center;
    gap: 20px;

    .search-input {
      width: 200px;
      
      :deep(.el-input__wrapper) {
        border-radius: 20px;
        background: #F5F7FA;
        box-shadow: none;
        
        &:hover, &:focus {
          box-shadow: none;
        }
      }
    }
    
    .nav-icon {
      font-size: 20px;
      color: #606266;
      cursor: pointer;
      transition: color 0.3s;
      
      &:hover {
        color: #18BC7B;
      }
    }
    
    .notification-badge {
      cursor: pointer;
    }

    .avatar-container {
      cursor: pointer;
      
      .avatar-wrapper {
        display: flex;
        align-items: center;
        gap: 8px;
        
        .user-avatar {
          border: 2px solid #E5E5E5;
        }
        
        .user-name {
          font-size: 14px;
          color: #303133;
        }
        
        .arrow-icon {
          font-size: 12px;
          color: #909399;
        }
      }
    }
  }
}
</style>
