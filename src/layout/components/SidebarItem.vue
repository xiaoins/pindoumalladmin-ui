<template>
  <div v-if="!item.meta || !item.meta.hidden">
    <template v-if="hasOneShowingChild(item.children, item) && (!onlyOneChild.children || onlyOneChild.noShowingChildren)">
      <router-link v-if="onlyOneChild.meta" :to="resolvePath(onlyOneChild.path)">
        <el-menu-item :index="resolvePath(onlyOneChild.path)">
          <!-- 自定义 SVG 图标 -->
          <img 
            v-if="onlyOneChild.meta.svgIcon" 
            :src="getIconPath(onlyOneChild.meta.svgIcon, onlyOneChild.meta.iconType)" 
            class="menu-svg-icon" 
          />
          <!-- Element Plus 图标 -->
          <el-icon v-else-if="onlyOneChild.meta.icon">
            <component :is="onlyOneChild.meta.icon" />
          </el-icon>
          <template #title>
            <span>{{ onlyOneChild.meta.title }}</span>
          </template>
        </el-menu-item>
      </router-link>
    </template>

    <el-sub-menu v-else :index="resolvePath(item.path)">
      <template #title>
        <!-- 自定义 SVG 图标 -->
        <img 
          v-if="item.meta && item.meta.svgIcon" 
          :src="getIconPath(item.meta.svgIcon, item.meta.iconType)" 
          class="menu-svg-icon" 
        />
        <!-- Element Plus 图标 -->
        <el-icon v-else-if="item.meta && item.meta.icon">
          <component :is="item.meta.icon" />
        </el-icon>
        <span>{{ item.meta.title }}</span>
      </template>
      <sidebar-item
        v-for="child in item.children"
        :key="child.path"
        :item="child"
        :base-path="resolvePath(child.path)"
      />
    </el-sub-menu>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import path from 'path-browserify'

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  basePath: {
    type: String,
    default: ''
  }
})

const onlyOneChild = ref(null)

// 获取图标路径
function getIconPath(iconName, iconType) {
  const folder = iconType === 'primary' ? 'Primarymenu' : 'Secondarymenu'
  return `/${folder}/${iconName}.svg`
}

function hasOneShowingChild(children = [], parent) {
  const showingChildren = children.filter(item => {
    if (item.meta && item.meta.hidden) {
      return false
    } else {
      onlyOneChild.value = item
      return true
    }
  })

  if (showingChildren.length === 1) {
    return true
  }

  if (showingChildren.length === 0) {
    onlyOneChild.value = { ...parent, path: '', noShowingChildren: true }
    return true
  }

  return false
}

function resolvePath(routePath) {
  return path.resolve(props.basePath, routePath)
}
</script>

<style lang="scss" scoped>
// 移除链接下划线
a {
  text-decoration: none !important;
  
  &:hover,
  &:focus,
  &:active {
    text-decoration: none !important;
  }
}

.menu-svg-icon {
  width: 18px;
  height: 18px;
  min-width: 18px;
  margin-right: 8px;
  vertical-align: middle;
  filter: brightness(0) saturate(100%) invert(25%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(95%) contrast(90%); // 让图标变成深灰色
}

// 收起时图标居中
:deep(.el-menu--collapse) {
  .menu-svg-icon {
    margin-right: 0;
  }
}

// 选中状态图标变绿色
:deep(.el-menu-item.is-active) {
  .menu-svg-icon {
    filter: brightness(0) saturate(100%) invert(58%) sepia(69%) saturate(456%) hue-rotate(108deg) brightness(92%) contrast(89%); // #18BC7B
  }
}

:deep(.el-sub-menu.is-active > .el-sub-menu__title) {
  .menu-svg-icon {
    filter: brightness(0) saturate(100%) invert(58%) sepia(69%) saturate(456%) hue-rotate(108deg) brightness(92%) contrast(89%); // #18BC7B
  }
}
</style>
