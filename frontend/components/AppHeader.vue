<template>
  <n-layout-header bordered class="app-header">
    <div class="header-content">
      <div class="logo-area" @click="$router.push('/')">
        <n-icon size="28" color="#18a058">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <path fill="currentColor" d="M12 3L1 9l11 6l9-4.91V17h2V9M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82Z" />
          </svg>
        </n-icon>
        <span class="logo-text">Alex的前端小站</span>
      </div>
      
      <div class="nav-links desktop-only">
        <n-button quaternary @click="$router.push('/')" :type="$route.path === '/' ? 'primary' : 'default'">
          <template #icon><n-icon><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M10 20v-6h4v6h5v-8h3L12 3L2 12h3v8h5z"/></svg></n-icon></template>
          首页
        </n-button>
        <n-button quaternary @click="$router.push('/blog')" :type="$route.path.startsWith('/blog') ? 'primary' : 'default'">
          <template #icon><n-icon><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M14 17H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2zM19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/></svg></n-icon></template>
          文章
        </n-button>
        <n-button quaternary @click="$router.push('/about')" :type="$route.path === '/about' ? 'primary' : 'default'">
          <template #icon><n-icon><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4s-4 1.79-4 4s1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg></n-icon></template>
          关于
        </n-button>
      </div>

      <div class="actions">
         <n-button circle secondary type="primary" class="mobile-menu-btn" @click="showMobileMenu = true">
            <template #icon>
              <n-icon><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M3 6h18v2H3V6m0 5h18v2H3v-2m0 5h18v2H3v-2z"/></svg></n-icon>
            </template>
         </n-button>
      </div>
    </div>

    <n-drawer v-model:show="showMobileMenu" width="240" placement="right">
      <n-drawer-content title="菜单">
        <n-menu :options="mobileMenuOptions" @update:value="handleMobileMenuSelect" />
      </n-drawer-content>
    </n-drawer>
  </n-layout-header>
</template>

<script setup lang="ts">
import { ref, h } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { NIcon } from 'naive-ui'
import { RouterLink } from 'vue-router'

const router = useRouter()
const route = useRoute()
const showMobileMenu = ref(false)

const mobileMenuOptions = [
  {
    label: '首页',
    key: '/',
  },
  {
    label: '文章列表',
    key: '/blog',
  },
  {
    label: '关于我',
    key: '/about',
  }
]

const handleMobileMenuSelect = (key: string) => {
  router.push(key)
  showMobileMenu.value = false
}
</script>

<style scoped lang="scss">
.app-header {
  height: 64px;
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
}

.logo-area {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 4px 8px;
  border-radius: 8px;
  
  &:hover {
    background-color: rgba(0, 0, 0, 0.03);
  }
}

.logo-text {
  font-size: 1.25rem;
  font-weight: 800;
  background: linear-gradient(120deg, #18a058 0%, #2080f0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.5px;
}

.nav-links {
  display: flex;
  gap: 16px;
}

.desktop-only {
  @media (max-width: 768px) {
    display: none;
  }
}

.mobile-menu-btn {
  display: flex;
}

.actions {
  display: none;
  @media (max-width: 768px) {
    display: flex;
    align-items: center;
  }
}
</style>
