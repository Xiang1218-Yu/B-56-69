<template>
  <n-layout class="layout-container">
    <app-header />
    <n-layout-content 
      ref="contentRef"
      content-style="padding: 0;" 
      :native-scrollbar="false"
    >
      <div class="main-wrapper">
        <slot />
      </div>
      <app-footer />
    </n-layout-content>
  </n-layout>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { AppHeader, AppFooter } from '#components'
import type { LayoutContentInst } from 'naive-ui'

const route = useRoute()
const contentRef = ref<LayoutContentInst | null>(null)

// Watch for route changes and scroll to top
watch(
  () => route.path,
  () => {
    contentRef.value?.scrollTo({ top: 0, behavior: 'smooth' })
  }
)
</script>

<style scoped lang="scss">
.layout-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-wrapper {
  min-height: calc(100vh - 64px - 200px); /* rough estimate for header/footer */
  width: 100%;
}
</style>
