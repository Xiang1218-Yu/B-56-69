<template>
  <n-layout-footer bordered class="app-footer">
    <div class="footer-content">
      <div class="footer-links">
        <div class="link-group">
          <h4>探索</h4>
          <a @click="$router.push('/blog')">技术文章</a>
          <a @click="$router.push('/about')">关于作者</a>
          <a>项目展示</a>
        </div>
        <div class="link-group">
          <h4>联系方式</h4>
          <a href="https://github.com" target="_blank">GitHub</a>
          <a href="https://twitter.com" target="_blank">Twitter</a>
          <a href="mailto:contact@example.com">Email</a>
        </div>
      </div>
      <n-divider />
      <div class="copyright">
        <n-text depth="3">
          &copy; {{ new Date().getFullYear() }} Alex的前端小站. 基于 Nuxt 3 & Naive UI 构建.
        </n-text>
      </div>
    </div>
  </n-layout-footer>
</template>

<style scoped lang="scss">
.app-footer {
  background-color: #f9f9f9;
  padding: 48px 24px 24px;
  margin-top: auto;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
}

.footer-links {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 32px;
  margin-bottom: 32px;
}

.link-group {
  display: flex;
  flex-direction: column;
  gap: 12px;

  h4 {
    margin: 0;
    font-size: 1rem;
    font-weight: 600;
    color: #333;
  }

  a {
    color: #666;
    text-decoration: none;
    cursor: pointer;
    font-size: 0.9rem;
    transition: color 0.2s;

    &:hover {
      color: #18a058;
    }
  }
}

.copyright {
  text-align: center;
  font-size: 0.85rem;
}
</style>
