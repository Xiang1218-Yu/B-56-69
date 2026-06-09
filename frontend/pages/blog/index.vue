<template>
  <div class="blog-page">
    <div class="blog-header">
      <n-h1 prefix="bar">博客文章</n-h1>
      <p class="subtitle">分享前端技术，记录学习历程，探讨面试与职业发展。</p>
    </div>

    <!-- Mobile Filter Bar (Visible only on mobile) -->
    <div class="mobile-filter-bar">
      <n-input v-model:value="searchQuery" placeholder="搜索文章..." round class="mobile-search-input">
        <template #prefix>
          <span class="search-icon">🔍</span>
        </template>
      </n-input>
      <n-button secondary circle type="primary" @click="showMobileMenu = true">
        <template #icon>
          <n-icon><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"/></svg></n-icon>
        </template>
      </n-button>
    </div>

    <n-grid x-gap="32" y-gap="32" cols="1 l:4" responsive="screen">
      <!-- Main Content -->
      <n-gi span="3" class="main-content-col">
        <n-space vertical size="large">
          <n-card v-for="post in filteredPosts" :key="post.id" class="blog-list-item" hoverable @click="$router.push(`/blog/${post.id}`)">
            <n-grid x-gap="24" cols="1 m:3" responsive="screen">
              <n-gi>
                <div class="item-cover-wrapper">
                  <img :src="post.coverSmall || post.cover" class="item-cover" />
                </div>
              </n-gi>
              <n-gi span="2">
                <div class="item-content">
                  <div class="item-meta">
                    <n-tag :type="getCategoryType(post.category)" size="small">{{ post.category }}</n-tag>
                    <span class="meta-separator">•</span>
                    <span class="date">{{ post.date }}</span>
                  </div>
                  <n-h2 class="item-title">{{ post.title }}</n-h2>
                  <p class="item-summary">{{ post.summary }}</p>
                  <div class="item-footer">
                    <n-space size="small">
                      <n-tag v-for="tag in post.tags" :key="tag" size="small" :bordered="false" class="tag-item">#{{ tag }}</n-tag>
                    </n-space>
                    <span class="read-more">阅读全文 →</span>
                  </div>
                </div>
              </n-gi>
            </n-grid>
          </n-card>
          
          <n-empty v-if="filteredPosts.length === 0" description="没有找到相关文章" />
        </n-space>
      </n-gi>

      <!-- Sidebar -->
      <n-gi class="sidebar-col">
        <div class="sidebar">
          <!-- Search -->
          <n-card class="sidebar-widget" size="small">
            <n-input v-model:value="searchQuery" placeholder="搜索文章..." round>
              <template #prefix>
                <span class="search-icon">🔍</span>
              </template>
            </n-input>
          </n-card>

          <!-- Categories -->
          <n-card title="文章分类" class="sidebar-widget" size="small" :segmented="{ content: true }">
            <n-list hoverable clickable>
              <n-list-item 
                :class="{ active: selectedCategory === null }"
                @click="selectCategory(null)"
              >
                <div class="category-item">
                  <span>全部分类</span>
                  <n-badge :value="posts.length" type="success" />
                </div>
              </n-list-item>
              <n-list-item 
                v-for="cat in categories" 
                :key="cat" 
                :class="{ active: selectedCategory === cat }"
                @click="selectCategory(cat)"
              >
                <div class="category-item">
                  <span>{{ cat }}</span>
                  <n-badge :value="getCategoryCount(cat)" type="success" />
                </div>
              </n-list-item>
            </n-list>
          </n-card>

          <!-- Tags -->
          <n-card title="热门标签" class="sidebar-widget tags-widget" size="small">
            <n-space>
              <n-tag 
                v-for="tag in allTags" 
                :key="tag" 
                clickable 
                :type="selectedTag === tag ? 'primary' : 'default'"
                @click="selectTag(tag)"
              >
                {{ tag }}
              </n-tag>
            </n-space>
          </n-card>
        </div>
      </n-gi>
    </n-grid>

    <!-- Mobile Drawer for Categories -->
    <n-drawer v-model:show="showMobileMenu" placement="right" :width="280">
      <n-drawer-content title="文章分类" closable>
        <n-list hoverable clickable>
          <n-list-item 
            :class="{ active: selectedCategory === null }"
            @click="selectCategory(null); showMobileMenu = false"
          >
            <div class="category-item">
              <span>全部分类</span>
              <n-badge :value="posts.length" type="success" />
            </div>
          </n-list-item>
          <n-list-item 
            v-for="cat in categories" 
            :key="cat" 
            :class="{ active: selectedCategory === cat }"
            @click="selectCategory(cat); showMobileMenu = false"
          >
            <div class="category-item">
              <span>{{ cat }}</span>
              <n-badge :value="getCategoryCount(cat)" type="success" />
            </div>
          </n-list-item>
        </n-list>
      </n-drawer-content>
    </n-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useMockData } from '@/composables/useMockData'
import { NDrawer, NDrawerContent, NIcon } from 'naive-ui'

const { posts, categories, allTags } = useMockData()

const searchQuery = ref('')
const selectedCategory = ref<string | null>(null)
const selectedTag = ref<string | null>(null)
const showMobileMenu = ref(false)

const filteredPosts = computed(() => {
  return posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                  post.summary.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesCategory = selectedCategory.value ? post.category === selectedCategory.value : true
    const matchesTag = selectedTag.value ? post.tags.includes(selectedTag.value) : true

    return matchesSearch && matchesCategory && matchesTag
  })
})

const getCategoryCount = (category: string) => {
  return posts.filter(p => p.category === category).length
}

const getCategoryType = (category: string) => {
  const map: Record<string, "default" | "primary" | "info" | "success" | "warning" | "error"> = {
    '前端面试': 'warning',
    '技术分享': 'success',
    'Design': 'info',
    'DevOps': 'error'
  }
  return map[category] || 'default'
}

const selectCategory = (cat: string | null) => {
  if (selectedCategory.value === cat) {
    // If clicking "All" when already "All", do nothing or stay "All"
    // Actually if cat is null and selected is null, setting to null is fine.
    // But if I click a category twice, it toggles off (becomes null).
    // If I click "All" (null) and I am already "All" (null), it sets to null.
    // If I click "All" (null) and I am "Tech" (string), it sets to null.
    
    // The existing logic:
    // if (selectedCategory.value === cat) { selectedCategory.value = null }
    // If cat is null: if (null === null) -> null. Correct.
    // If cat is 'Tech': if ('Tech' === 'Tech') -> null. Correct.
    
    // But wait, if I am on "All" (null) and I click "All" (null), 
    // it enters the if branch and sets it to null. No change. Correct.
    
    // So logic is fine, just type needs update.
    selectedCategory.value = null
  } else {
    selectedCategory.value = cat
    selectedTag.value = null // Reset tag when changing category
  }
}

const selectTag = (tag: string) => {
  if (selectedTag.value === tag) {
    selectedTag.value = null
  } else {
    selectedTag.value = tag
  }
}
</script>

<style scoped lang="scss">
.blog-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px;
}

.blog-header {
  margin-bottom: 40px;
  text-align: center;

  .subtitle {
    color: #666;
    font-size: 1.1rem;
    margin-top: 8px;
  }
}

.blog-list-item {
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
}

.item-cover-wrapper {
  height: 100%;
  min-height: 180px;
  overflow: hidden;
  border-radius: 4px;
}

.item-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;

  &:hover {
    transform: scale(1.05);
  }
}

.item-content {
  display: flex;
  flex-direction: column;
  height: 100%;
  justify-content: space-between;
}

.item-meta {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  font-size: 0.85rem;
  color: #888;
}

.meta-separator {
  margin: 0 8px;
}

.item-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 8px 0;
  line-height: 1.3;
}

.item-summary {
  color: #555;
  margin-bottom: 16px;
  line-height: 1.6;
  flex-grow: 1;
}

.item-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.read-more {
  color: var(--n-primary-color);
  font-weight: 500;
  font-size: 0.9rem;
}

.sidebar {
  position: sticky;
  top: 88px;
}

.sidebar-widget {
  margin-bottom: 24px;
}

.category-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.mobile-filter-bar {
  display: none;
  margin-bottom: 24px;
  gap: 12px;
  align-items: center;

  .mobile-search-input {
    flex-grow: 1;
  }
}

@media (max-width: 1023px) {
  .sidebar-col {
    display: none;
  }

  .mobile-filter-bar {
    display: flex;
    padding: 0 24px;
  }
}
</style>

<style scoped lang="scss">
.blog-page {
  padding: 40px 0;
  max-width: 1200px;
  margin: 0 auto;
}

.blog-header {
  margin-bottom: 48px;
  text-align: center;
  
  h1 {
    font-size: 2.5rem;
    margin-bottom: 16px;
    padding: 0 24px;
  }
  
  .subtitle {
    font-size: 1.1rem;
    color: #666;
    padding: 0 24px;
  }
}

.blog-list-item {
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    
    .item-title {
      color: var(--n-primary-color);
    }
  }

  .item-cover-wrapper {
    height: 100%;
    min-height: 200px;
    border-radius: 8px;
    overflow: hidden;
    
    .item-cover {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s;
    }
  }
  
  &:hover .item-cover {
    transform: scale(1.05);
  }

  .item-content {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 8px 0;
    
    .item-meta {
      display: flex;
      align-items: center;
      margin-bottom: 12px;
      font-size: 0.85rem;
      
      .meta-separator {
        margin: 0 8px;
        color: #ddd;
      }
      
      .date {
        color: #999;
      }
    }
    
    .item-title {
      font-size: 1.5rem;
      margin: 0 0 12px;
      line-height: 1.3;
      transition: color 0.2s;
    }
    
    .item-summary {
      color: #666;
      line-height: 1.6;
      margin-bottom: 24px;
      flex-grow: 1;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    
    .item-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      
      .read-more {
        color: var(--n-primary-color);
        font-weight: 500;
        font-size: 0.9rem;
      }
    }
  }
}

.sidebar {
  position: sticky;
  top: 88px;
  
  .sidebar-widget {
    margin-bottom: 24px;
  }
  
  .category-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 4px;
  }
}

.active {
  background-color: rgba(24, 160, 88, 0.1);
  color: var(--n-primary-color);
  font-weight: 500;
}
</style>
