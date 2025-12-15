<template>
  <img :src="iconPath" :class="['svg-icon', className]" :style="{ width: size, height: size }" />
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'primary' // 'primary' 或 'secondary'
  },
  size: {
    type: String,
    default: '18px'
  },
  className: {
    type: String,
    default: ''
  }
})

const iconPath = computed(() => {
  const folder = props.type === 'primary' ? 'Primarymenu' : 'Secondarymenu'
  return `/${folder}/${props.name}.svg`
})
</script>

<style scoped>
.svg-icon {
  display: inline-block;
  vertical-align: middle;
  fill: currentColor;
}
</style>
