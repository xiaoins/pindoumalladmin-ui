<template>
  <div class="sidebar">
    <div class="logo-container">
      <img src="/pindou-removebg-preview.svg" class="logo-img" alt="拼豆商城" />
      <h1 class="sidebar-title" v-show="appStore.sidebar.opened">
        <span>拼豆电商管理后台</span>
      </h1>
    </div>
    <el-scrollbar>
      <el-menu
        :default-active="activeMenu"
        :collapse="!appStore.sidebar.opened"
        :background-color="variables.sidebarBgColor"
        :text-color="variables.sidebarTextColor"
        :active-text-color="variables.sidebarActiveTextColor"
        :unique-opened="false"
        :collapse-transition="false"
        mode="vertical"
      >
        <SidebarItem
          v-for="route in routes"
          :key="route.path"
          :item="route"
          :base-path="route.path"
        />
      </el-menu>
    </el-scrollbar>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import SidebarItem from './SidebarItem.vue'
import { constantRoutes } from '@/router'

// 侧边栏样式变量 - 白色主题
const variables = {
  sidebarBgColor: '#FFFFFF',
  sidebarTextColor: '#303133',
  sidebarActiveTextColor: '#18BC7B'
}

const route = useRoute()
const appStore = useAppStore()

const routes = computed(() => constantRoutes)
const activeMenu = computed(() => route.path)
</script>

<style lang="scss" scoped>
@import '@/assets/styles/variables.scss';

.sidebar {
  height: 100%;
  background: #FFFFFF;
  overflow: hidden;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.05);
  
  .logo-container {
    height: 60px;
    padding: 10px 16px;
    display: flex;
    align-items: center;
    border-bottom: 1px solid #E8E8E8;
    background: #FFFFFF;
    
    .logo-img {
      width: 36px;
      height: 36px;
      object-fit: contain;
    }
    
    .sidebar-title {
      font-size: 16px;
      color: #18BC7B;
      margin: 0;
      margin-left: 10px;
      font-weight: 600;
      white-space: nowrap;
    }
  }
  
  // 移除链接下划线
  :deep(a) {
    text-decoration: none !important;
  }
  
  :deep(.el-menu) {
    border: none;
    background: transparent !important;
    
    // 收起时隐藏文字
    &.el-menu--collapse {
      width: 54px !important;
      
      .el-sub-menu__title {
        span {
          display: none;
        }
        .el-sub-menu__icon-arrow {
          display: none;
        }
      }
      
      .el-menu-item {
        span {
          display: none;
        }
      }
    }
  }
  
  :deep(.el-menu-item),
  :deep(.el-sub-menu__title) {
    height: 50px;
    line-height: 50px;
    overflow: hidden;
    color: #606266;
    
    &:hover {
      background: #F5F7FA !important;
      color: #18BC7B;
    }
    
    .el-icon {
      color: #909399;
      font-size: 18px;
    }
  }
  
  :deep(.el-menu-item.is-active) {
    background: rgba(24, 188, 123, 0.1) !important;
    color: #18BC7B !important;
    border-right: 3px solid #18BC7B;
    
    .el-icon {
      color: #18BC7B;
    }
  }
  
  :deep(.el-sub-menu.is-active > .el-sub-menu__title) {
    color: #18BC7B !important;
    
    .el-icon {
      color: #18BC7B;
    }
  }
}
</style>
