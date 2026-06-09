<template>
  <div class="post-detail-page">
    <div class="container-narrow">
      <n-button text @click="$router.push('/blog')" class="back-link">
        <template #icon><span>←</span></template>
        返回文章列表
      </n-button>

      <template v-if="post">
        <!-- Article Header -->
        <header class="article-header">
          <div class="meta-tags">
            <n-tag type="success" round>{{ post.category }}</n-tag>
            <span class="read-time">{{ post.readTime }}</span>
          </div>
          <n-h1 class="article-title">{{ post.title }}</n-h1>
          <div class="author-meta">
            <n-avatar round size="small" :src="userProfile.avatar" />
            <span class="author-name">{{ userProfile.name }}</span>
            <span class="dot">•</span>
            <span class="publish-date">{{ post.date }}</span>
            <span class="dot">•</span>
            <span class="views">{{ post.views }} 阅读</span>
          </div>
        </header>

        <!-- Cover Image -->
        <div class="article-cover">
          <img :src="post.cover" :alt="post.title" />
        </div>

        <!-- Article Content -->
        <article class="article-content">
          <div v-html="post.content"></div>
        </article>

        <n-divider />

        <!-- Tags & Share -->
        <div class="article-footer">
          <n-space>
            <span class="label">标签:</span>
            <n-tag v-for="tag in post.tags" :key="tag" size="small">#{{ tag }}</n-tag>
          </n-space>
        </div>

        <!-- Navigation -->
        <div class="post-navigation">
           <n-alert title="感谢阅读！" type="info" :bordered="false">
             如果您觉得这篇文章有帮助，欢迎查看更多文章。
           </n-alert>
        </div>
      </template>

      <n-result v-else status="404" title="文章未找到" description="抱歉，您访问的文章不存在。">
        <template #footer>
          <n-button @click="$router.push('/blog')">返回博客</n-button>
        </template>
      </n-result>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useMockData } from '@/composables/useMockData'

const route = useRoute()
const { posts, userProfile } = useMockData()

const postId = parseInt(route.params.id as string)
const post = computed(() => posts.find(p => p.id === postId))
</script>

<style scoped lang="scss">
.post-detail-page {
  padding: 40px 24px 80px;
}

.container-narrow {
  max-width: 1200px;
  margin: 0 auto;
}

.back-link {
  margin-bottom: 32px;
  color: #666;
  
  &:hover {
    color: var(--n-primary-color);
  }
}

.article-header {
  text-align: center;
  margin-bottom: 40px;

  .meta-tags {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
    
    .read-time {
      color: #999;
      font-size: 0.9rem;
    }
  }
  
  .article-title {
    font-size: 2.5rem;
    font-weight: 800;
    line-height: 1.3;
    margin-bottom: 24px;
  }
  
  .author-meta {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    color: #666;
    
    .author-name {
      font-weight: 500;
      color: #333;
    }
    
    .dot {
      color: #ddd;
    }
  }
}

.article-cover {
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 48px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  
  img {
    width: 100%;
    display: block;
  }
}

.article-content {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #333;
  
  :deep(h2) {
    font-size: 1.8rem;
    margin: 40px 0 20px;
    font-weight: 700;
  }
  
  :deep(h3) {
    font-size: 1.4rem;
    margin: 32px 0 16px;
    font-weight: 600;
  }
  
  :deep(p) {
    margin-bottom: 24px;
  }
  
  :deep(ul), :deep(ol) {
    margin-bottom: 24px;
    padding-left: 24px;
  }
  
  :deep(li) {
    margin-bottom: 8px;
  }
  
  :deep(blockquote) {
    border-left: 4px solid var(--n-primary-color);
    margin: 32px 0;
    padding: 16px 24px;
    background-color: #f9f9f9;
    font-style: italic;
    color: #555;
  }
  
  :deep(code) {
    background-color: #f0f0f0;
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 0.9em;
    color: #d63200;
  }
}

.article-footer {
  margin-top: 32px;
  
  .label {
    font-weight: 600;
    color: #666;
  }
}

.post-navigation {
  margin-top: 48px;
}
</style>
