<template>
  <div class="home-page">
    <!-- Hero Section -->
    <div class="hero-section">
      <div class="hero-grid">
        <div class="hero-text-col">
          <div class="hero-content">
            <h1 class="hero-title">
              你好，我是 <span class="highlight">{{ userProfile.name }}</span>
            </h1>
            <p class="hero-subtitle">
              {{ userProfile.bio }}
            </p>
            <div class="hero-actions">
              <button class="btn btn-primary btn-large" @click="$router.push('/blog')">
                浏览博客
              </button>
              <button class="btn btn-secondary btn-large" @click="$router.push('/about')">
                关于我
              </button>
            </div>
            <div class="hero-stats">
              <div class="stat-item">
                <div class="stat-label">文章数</div>
                <div class="stat-value">{{ posts.length }}</div>
              </div>
              <div class="stat-item">
                <div class="stat-label">总阅读量</div>
                <div class="stat-value">{{ totalViews }}</div>
              </div>
              <div class="stat-item">
                <div class="stat-label">关注者</div>
                <div class="stat-value">500+</div>
              </div>
            </div>
          </div>
        </div>
        <div class="hero-image-col">
          <div class="hero-image-wrapper">
             <img :src="userProfile.avatar" alt="Profile" class="hero-image" />
          </div>
        </div>
      </div>
    </div>

    <hr class="divider" />

    <!-- Recent Posts Section -->
    <div class="recent-posts">
      <div class="section-header">
        <h2>最新文章</h2>
        <button class="btn btn-text" @click="$router.push('/blog')">
          查看全部 <span class="icon">→</span>
        </button>
      </div>
      
      <div class="posts-grid">
        <div v-for="post in recentPosts" :key="post.id" class="grid-item">
          <div class="post-card" @click="$router.push(`/blog/${post.id}`)">
            <div class="card-cover-wrapper">
              <img :src="post.coverSmall || post.cover" class="card-cover" />
            </div>
            <div class="card-content">
              <div class="card-meta">
                <span class="tag tag-success">{{ post.category }}</span>
                <span class="date">{{ post.date }}</span>
              </div>
              <h3 class="post-title">{{ post.title }}</h3>
              <p class="post-summary">
                {{ post.summary }}
              </p>
            </div>
            <div class="card-footer">
              <div class="footer-content">
                <span class="read-time">{{ post.readTime }}</span>
                <button class="btn btn-text btn-primary">阅读全文</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useMockData } from '@/composables/useMockData'

const { userProfile, posts } = useMockData()

const recentPosts = computed(() => posts.slice(0, 3))
const totalViews = computed(() => posts.reduce((acc, post) => acc + post.views, 0))
</script>

<style>
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  background-color: #f5f5f5;
  color: #333;
}
</style>

<style scoped lang="scss">
$primary-color: #18a058;
$primary-hover: #36ad6a;
$text-color: #333;
$bg-color: #f5f5f5;
$card-bg: #fff;

.home-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px;
}

/* Hero Section */
.hero-section {
  padding: 40px 0 80px;
  
  .hero-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
    
    @media (min-width: 768px) {
      grid-template-columns: 1fr 1fr;
      align-items: center;
    }
  }

  .hero-content {
    .hero-title {
      font-size: 3rem;
      font-weight: 800;
      line-height: 1.2;
      margin: 0 0 1.5rem;
      color: $text-color;
      
      .highlight {
        color: $primary-color;
        background: linear-gradient(120deg, rgba(24, 160, 88, 0.1) 0%, rgba(24, 160, 88, 0.1) 100%);
        background-repeat: no-repeat;
        background-size: 100% 30%;
        background-position: 0 88%;
      }
    }

    .hero-subtitle {
      font-size: 1.25rem;
      color: #666;
      margin: 0 0 2.5rem;
      max-width: 600px;
      line-height: 1.6;
    }

    .hero-actions {
      margin-bottom: 3rem;
      display: flex;
      gap: 16px;
    }
    
    .hero-stats {
      display: flex;
      gap: 32px;
      
      .stat-item {
        .stat-label {
          font-size: 0.9rem;
          color: #666;
          margin-bottom: 4px;
        }
        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: $text-color;
        }
      }
    }
  }

  .hero-image-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    
    .hero-image {
      width: 100%;
      max-width: 450px;
      border-radius: 24px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.1);
      transition: transform 0.3s ease;
      
      &:hover {
        transform: translateY(-10px);
      }
    }
  }
}

.divider {
  border: none;
  border-top: 1px solid #eee;
  margin: 0;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid transparent;
  outline: none;
  cursor: pointer;
  transition: all 0.3s;
  font-family: inherit;
  border-radius: 4px;
  
  &.btn-large {
    padding: 10px 24px;
    font-size: 1rem;
    height: 46px;
  }
  
  &.btn-primary {
    background-color: $primary-color;
    color: #fff;
    
    &:hover {
      background-color: $primary-hover;
    }
  }
  
  &.btn-secondary {
    background-color: transparent;
    border-color: #ddd;
    color: #666;
    
    &:hover {
      border-color: $primary-color;
      color: $primary-color;
    }
  }
  
  &.btn-text {
    background: none;
    padding: 0;
    color: #666;
    height: auto;
    
    &:hover {
      color: $primary-color;
    }
    
    &.btn-primary {
      color: $primary-color;
      
      &:hover {
        color: $primary-hover;
      }
    }
  }
  
  .icon {
    margin-left: 4px;
  }
}

/* Tags */
.tag {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 0.8rem;
  line-height: 1.5;
  
  &.tag-success {
    background-color: rgba(24, 160, 88, 0.1);
    color: $primary-color;
  }
}

/* Recent Posts */
.recent-posts {
  padding: 40px 0;
  
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 32px;
    
    h2 {
      font-size: 1.75rem;
      font-weight: 600;
      margin: 0;
      color: $text-color;
    }
  }

  .posts-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
    
    @media (min-width: 640px) {
      grid-template-columns: repeat(2, 1fr);
    }
    
    @media (min-width: 1024px) {
      grid-template-columns: repeat(3, 1fr);
    }
  }
}

.post-card {
  height: 100%;
  background-color: $card-bg;
  border-radius: 8px;
  border: 1px solid #eee;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.08);
  }
  
  .card-cover-wrapper {
    position: relative;
    padding-top: 50%; /* 2:1 Aspect Ratio */
    overflow: hidden;
    
    .card-cover {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
  
  .card-content {
    padding: 16px;
    flex-grow: 1;
    
    .card-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
      
      .date {
        font-size: 0.85rem;
        color: #999;
      }
    }
    
    .post-title {
      font-size: 1.25rem;
      margin: 0 0 12px;
      line-height: 1.4;
      font-weight: 600;
      color: $text-color;
    }
    
    .post-summary {
      font-size: 0.95rem;
      color: #666;
      line-height: 1.6;
      margin: 0;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  }
  
  .card-footer {
    padding: 0 16px 16px;
    
    .footer-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      
      .read-time {
        font-size: 0.9rem;
        color: #999;
      }
    }
  }
}

@media (max-width: 768px) {
  .hero-section {
    padding: 20px 0 40px;
    
    .hero-content {
      text-align: center;
      
      .hero-title {
        font-size: 2rem;
      }
      
      .hero-actions, .hero-stats {
        justify-content: center;
      }
      
      .hero-actions {
        flex-direction: column;
        
        .btn {
          width: 100%;
        }
      }
    }
    
    .hero-image-wrapper {
      margin-top: 40px;
    }
  }
}
</style>
