<template>
  <div class="about-page">
    <!-- Profile Hero Section -->
    <div class="profile-hero">
      <div class="hero-content">
        <div class="avatar-wrapper">
          <n-avatar :size="120" :src="userProfile.avatar" round bordered class="hero-avatar" />
          <div class="status-indicator"></div>
        </div>
        
        <h1 class="hero-name">{{ userProfile.name }}</h1>
        <p class="hero-role">{{ userProfile.role }}</p>
        
        <div class="hero-location">
          <n-icon size="16">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5a2.5 2.5 0 0 1 0 5z"/></svg>
          </n-icon>
          <span>{{ userProfile.location }}</span>
        </div>

        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-value">30+</span>
            <span class="stat-label">技术文章</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">128</span>
            <span class="stat-label">开源项目</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">15万+</span>
            <span class="stat-label">代码贡献</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">5年</span>
            <span class="stat-label">从业年限</span>
          </div>
        </div>
      </div>
      
      <div class="hero-shape">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" class="shape-fill"></path>
        </svg>
      </div>
    </div>

    <div class="main-container">
      <n-grid x-gap="24" y-gap="24" cols="1 m:3" responsive="screen">
        
        <!-- Left Column: Main Content -->
        <n-gi span="1 m:2">
          <!-- Introduction Card -->
          <n-card class="content-card intro-card" :bordered="false">
            <template #header>
              <div class="card-header-with-icon">
                <n-icon size="24" color="#18a058">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3s-3-1.34-3-3s1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22c.03-1.99 4-3.08 6-3.08c1.99 0 5.97 1.09 6 3.08c-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
                </n-icon>
                <span>你好，我是 {{ userProfile.name }}</span>
              </div>
            </template>
            <div class="bio-content">
              <p class="bio-lead">{{ userProfile.bio }}</p>
              <p>
                我是一名充满激情的前端开发者，拥有超过 5 年的行业经验。我热衷于探索前沿技术，致力于构建高性能、用户体验卓越的 Web 应用。
              </p>
              <p>
                我的技术栈主要围绕 Vue.js 和 React 生态系统，同时也涉猎 Node.js 后端开发和 DevOps 实践。我相信代码不仅是逻辑的堆砌，更是艺术的表达。
              </p>
              <div class="quote-box">
                "代码不仅是逻辑的堆砌，更是艺术的表达。"
              </div>
            </div>
          </n-card>

          <!-- Experience Timeline -->
          <n-card class="content-card" :bordered="false" title="工作经历" style="margin-top: 24px">
            <template #header-extra>
              <n-icon size="20" color="#666">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1s-1-.45-1-1s.45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
              </n-icon>
            </template>
            <div class="timeline-wrapper">
              <n-timeline>
                <n-timeline-item type="success">
                  <template #header>
                    <span class="timeline-title">高级前端工程师</span>
                    <span class="timeline-time">2023 - 至今</span>
                  </template>
                  <div class="timeline-content">
                    <p class="company-name">TechVision 科技有限公司</p>
                    <p>负责公司核心 SaaS 产品的前端架构重构，引入微前端方案，提升团队开发效率 30%。主导设计系统的搭建与维护。</p>
                  </div>
                </n-timeline-item>
                <n-timeline-item type="info">
                  <template #header>
                    <span class="timeline-title">前端开发工程师</span>
                    <span class="timeline-time">2020 - 2023</span>
                  </template>
                  <div class="timeline-content">
                    <p class="company-name">汇通电商解决方案</p>
                    <p>参与大型电商平台的开发，负责购物车及结算流程。通过性能优化专项，将首屏加载时间降低了 40%。</p>
                  </div>
                </n-timeline-item>
                <n-timeline-item type="warning">
                  <template #header>
                    <span class="timeline-title">初级开发工程师</span>
                    <span class="timeline-time">2018 - 2020</span>
                  </template>
                  <div class="timeline-content">
                    <p class="company-name">创意互联工作室</p>
                    <p>负责企业官网及后台管理系统的开发与维护，积累了扎实的 HTML/CSS/JS 基础。</p>
                  </div>
                </n-timeline-item>
              </n-timeline>
            </div>
          </n-card>
        </n-gi>

        <!-- Right Column: Sidebar -->
        <n-gi span="1 m:1">
          <!-- Skills Card -->
          <n-card class="content-card" :bordered="false" title="技术栈" size="small">
            <div class="skills-section">
              <p class="skills-category">核心</p>
              <n-flex size="small">
                <n-tag :bordered="false" type="success" round size="small">Vue.js 3</n-tag>
                <n-tag :bordered="false" type="info" round size="small">React</n-tag>
                <n-tag :bordered="false" type="warning" round size="small">TypeScript</n-tag>
              </n-flex>
              
              <p class="skills-category">生态</p>
              <n-flex size="small">
                <n-tag :bordered="false" round size="small">Nuxt 3</n-tag>
                <n-tag :bordered="false" round size="small">Pinia</n-tag>
                <n-tag :bordered="false" round size="small">Tailwind</n-tag>
                <n-tag :bordered="false" round size="small">Vite</n-tag>
              </n-flex>

              <p class="skills-category">后端 & 运维</p>
              <n-flex size="small">
                <n-tag :bordered="false" round size="small">Node.js</n-tag>
                <n-tag :bordered="false" round size="small">Docker</n-tag>
                <n-tag :bordered="false" round size="small">GraphQL</n-tag>
              </n-flex>
            </div>
          </n-card>

          <!-- Contact Card -->
          <n-card class="content-card" :bordered="false" title="保持联系" size="small" style="margin-top: 24px">
            <div class="contact-links">
              <n-button block tag="a" :href="userProfile.socials.github" target="_blank" type="primary" secondary class="contact-btn">
                <template #icon>
                  <n-icon><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg></n-icon>
                </template>
                GitHub
              </n-button>
              <n-button block tag="a" :href="userProfile.socials.twitter" target="_blank" type="info" secondary class="contact-btn">
                <template #icon>
                  <n-icon><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M22.46 6c-.77.35-1.6.58-2.46.69c.88-.53 1.56-1.37 1.88-2.38c-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29c0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15c0 1.49.75 2.81 1.91 3.56c-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07a4.28 4.28 0 0 0 4 2.98a8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21C16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56c.84-.6 1.56-1.36 2.14-2.23z"/></svg></n-icon>
              </template>
              Twitter
            </n-button>
            <n-button block tag="a" :href="userProfile.socials.email" type="error" secondary class="contact-btn">
              <template #icon>
                <n-icon><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5l-8-5V6l8 5l8-5v2z"/></svg></n-icon>
              </template>
              发送邮件
            </n-button>
          </div>
        </n-card>
      </n-gi>
    </n-grid>
  </div>
  </div>
</template>

<script setup lang="ts">
import { useMockData } from '@/composables/useMockData'
import { NIcon } from 'naive-ui'

const { userProfile } = useMockData()
</script>

<style scoped lang="scss">
.about-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 60px;
}

// Profile Hero Styles
.profile-hero {
  position: relative;
  min-height: 480px;
  background: linear-gradient(135deg, #18a058 0%, #2080f0 100%);
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 24px 100px;
  text-align: center;
  overflow: hidden;
  
  .hero-content {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    max-width: 800px;
  }

  .avatar-wrapper {
    position: relative;
    margin-bottom: 24px;
    
    .hero-avatar {
      border: 4px solid rgba(255, 255, 255, 0.4);
      box-shadow: 0 8px 24px rgba(0,0,0,0.2);
    }
    
    .status-indicator {
      position: absolute;
      bottom: 8px;
      right: 8px;
      width: 24px;
      height: 24px;
      background: #18a058;
      border: 4px solid #fff;
      border-radius: 50%;
      box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    }
  }
  
  .hero-name {
    font-size: 3rem;
    font-weight: 800;
    margin: 0 0 8px;
    text-shadow: 0 4px 12px rgba(0,0,0,0.15);
    letter-spacing: -0.5px;
  }
  
  .hero-role {
    font-size: 1.25rem;
    opacity: 0.95;
    margin-bottom: 12px;
    font-weight: 300;
    letter-spacing: 1px;
  }
  
  .hero-location {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(255, 255, 255, 0.2);
    padding: 6px 16px;
    border-radius: 20px;
    backdrop-filter: blur(8px);
    font-size: 0.95rem;
    margin-bottom: 32px;
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
  
  .hero-stats {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 48px;
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(12px);
    border-radius: 16px;
    padding: 24px 48px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 8px 32px rgba(0,0,0,0.1);
    margin: 0 auto;
    width: auto;
    max-width: none;
    
    .stat-item {
      text-align: center;
      padding: 0;
      min-width: 80px;
      
      .stat-value {
        display: block;
        font-size: 1.5rem;
        font-weight: 800;
        margin-bottom: 4px;
      }
      .stat-label {
        font-size: 0.75rem;
        opacity: 0.9;
        text-transform: uppercase;
        letter-spacing: 1px;
        font-weight: 600;
      }
    }
  }
  
  .hero-shape {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    overflow: hidden;
    line-height: 0;
    
    svg {
      position: relative;
      display: block;
      width: calc(100% + 1.3px);
      height: 80px;
    }
    
    .shape-fill {
      fill: #f5f7fa;
    }
  }
}

// Layout & Cards
.main-container {
  max-width: 1100px;
  margin: -80px auto 0;
  padding: 0 24px;
  position: relative;
  z-index: 10;
}

.content-card {
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
  background: white;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
  }
}

.card-header-with-icon {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.25rem;
  font-weight: 700;
  color: #333;
}

// Bio Section
.intro-card {
  .bio-content {
    padding: 8px 0;
  }
  
  .bio-lead {
    font-size: 1.15rem;
    font-weight: 500;
    color: #2c3e50;
    margin-bottom: 20px;
    line-height: 1.8;
  }
  
  p {
    margin-bottom: 16px;
    line-height: 1.7;
    color: #555;
  }
  
  .quote-box {
    margin-top: 24px;
    padding: 16px 24px;
    background-color: #f0f9f4;
    border-left: 4px solid #18a058;
    color: #18a058;
    font-style: italic;
    font-weight: 500;
    border-radius: 4px;
  }
}

// Timeline
.timeline-wrapper {
  padding: 8px 0;
  
  .timeline-title {
    font-weight: 700;
    font-size: 1.05rem;
    color: #333;
  }
  
  .timeline-time {
    margin-left: 12px;
    font-size: 0.85rem;
    color: #888;
    background: #f5f5f5;
    padding: 2px 8px;
    border-radius: 12px;
  }
  
  .timeline-content {
    margin-top: 8px;
    
    .company-name {
      font-weight: 600;
      color: #18a058;
      margin-bottom: 4px;
    }
    
    p {
      color: #666;
      line-height: 1.6;
      font-size: 0.95rem;
    }
  }
}

// Contact
.contact-links {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  
  .contact-btn {
    transition: transform 0.2s;
    text-align: center; /* Ensure text is centered */
    justify-content: center; /* Center content in flex container */
    padding: 0;
    
    &:hover {
      transform: translateX(4px);
    }
  }
}

// Skills
.skills-section {
  .skills-category {
    font-size: 0.85rem;
    font-weight: 700;
    color: #888;
    margin: 16px 0 8px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    
    &:first-child {
      margin-top: 0;
    }
  }
}

// Animations
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.content-card {
  animation: fadeInUp 0.6s ease-out backwards;
}

@media (max-width: 768px) {
  .profile-hero {
    min-height: auto;
    padding-bottom: 80px;
    
    .hero-name {
      font-size: 2.2rem;
    }

    .hero-stats {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      width: 90%;
      padding: 20px 16px;
      gap: 20px 12px;
      max-width: 400px;
      margin: 0 auto;
      margin-bottom: 24px;
      
      .stat-item {
        min-width: 0; /* Reset min-width from PC */
        
        .stat-value {
          font-size: 1.35rem;
        }
        
        .stat-label {
          font-size: 0.8rem;
          opacity: 0.85;
        }
      }
    }
  }
  
  .main-container {
    margin-top: -40px;
    padding: 0 16px;
  }
}

@media (max-width: 576px) {
  /* Additional mobile-specific adjustments if needed */
}
</style>
