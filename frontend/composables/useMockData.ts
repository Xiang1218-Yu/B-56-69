
export interface BlogPost {
  id: number
  title: string
  summary: string
  content: string
  cover: string
  coverSmall: string
  date: string
  category: string
  tags: string[]
  views: number
  readTime: string
}

export interface UserProfile {
  name: string
  avatar: string
  bio: string
  role: string
  location: string
  socials: {
    github: string
    twitter: string
    email: string
  }
}

export const useMockData = () => {
  const userProfile: UserProfile = {
    name: 'Alex',
    // 使用固定的 Picsum ID 作为头像，ID 64 看起来像人像，或者使用 ID 1005 (人物)
    // 这里使用 ID 64 (女孩侧脸) 或者 1005 (人物) 
    avatar: 'https://picsum.photos/id/64/200/200',
    bio: '热爱前端的全栈开发者 | Vue.js & Nuxt 爱好者 | 开源贡献者',
    role: '高级前端工程师',
    location: '中国，上海',
    socials: {
      github: 'https://github.com',
      twitter: 'https://twitter.com',
      email: 'mailto:alex@example.com'
    }
  }

  // Base posts (first 4) - Rich Content
  const basePosts: BlogPost[] = [
    {
      id: 1,
      title: '2025 前端面试高频考点：Vue3 响应式原理深度解析',
      summary: '深入探讨 Vue3 的响应式系统，Proxy 与 Reflect 的配合，以及与 Vue2 Object.defineProperty 的区别，助你拿下大厂 Offer。本文将从源码角度详细剖析每一个细节，包括 effect 的调度机制、computed 的懒执行原理等。',
      content: `
        <p>Vue3 的响应式系统是面试中的必考题，也是理解 Vue3 核心机制的关键。本文将带你从源码层面彻底搞懂它。我们将不仅仅停留在 Proxy 的基本用法，还会深入到依赖收集、副作用调度、以及 Vue 3.5 版本带来的性能优化。</p>
        
        <h2>1. 为什么要用 Proxy？</h2>
        <p>在 Vue2 中，响应式是基于 <code>Object.defineProperty</code> 实现的。这种方式存在一些明显的缺陷，导致了 Vue2 在某些场景下的性能瓶颈和开发体验问题：</p>
        <ul>
          <li><strong>初始化性能问题</strong>：需要递归遍历对象的所有属性进行 getter/setter 劫持。对于深层嵌套的对象，初始化时的递归成本非常高，造成明显的阻塞。</li>
          <li><strong>无法监听数组变化</strong>：Vue2 不得不重写数组的 7 个变更方法（push, pop, shift, unshift, splice, sort, reverse）来实现响应式，且无法拦截通过索引修改数组元素的操作（如 <code>arr[0] = 1</code>）以及修改数组长度的操作。</li>
          <li><strong>动态添加属性</strong>：必须使用 <code>Vue.set</code> 或 <code>this.$set</code> 才能让新添加的属性具有响应式。删除属性也需要用 <code>Vue.delete</code>。</li>
          <li><strong>Map 和 Set 支持缺失</strong>：Vue2 的响应式系统难以完美支持 Map、Set 等 ES6 新增的数据结构。</li>
        </ul>
        <p>Vue3 引入了 ES6 的 <strong>Proxy</strong>，完美解决了上述问题。Proxy 可以拦截对象的所有操作（包括属性读取、赋值、枚举、函数调用、删除属性等），并且是懒加载的，只有在访问深层属性时才会进行代理，大大提升了性能。</p>

        <h3>Proxy 基础示例</h3>
        <pre><code class="language-javascript">const raw = { count: 0 }
const proxy = new Proxy(raw, {
  get(target, key, receiver) {
    console.log('读取:', key)
    return Reflect.get(target, key, receiver)
  },
  set(target, key, value, receiver) {
    console.log('设置:', key, value)
    const result = Reflect.set(target, key, value, receiver)
    return result
  },
  deleteProperty(target, key) {
    console.log('删除:', key)
    return Reflect.deleteProperty(target, key)
  },
  has(target, key) {
    console.log('检查是否存在:', key)
    return Reflect.has(target, key)
  }
})

proxy.count++ // 触发读取和设置
'count' in proxy // 触发 has 拦截
delete proxy.count // 触发 deleteProperty 拦截</code></pre>

        <h2>2. Reflect 的作用</h2>
        <p>你可能会问，既然有了 Proxy，为什么还需要 Reflect？直接操作 <code>target[key]</code> 不行吗？</p>
        <pre><code class="language-javascript">const person = {
  _name: 'Alex',
  get name() {
    return this._name
  }
}
const personProxy = new Proxy(person, {
  get(target, key) {
    return target[key] // 错误写法
  }
})</code></pre>
        <p>在上面的例子中，如果我们访问 <code>personProxy.name</code>，<code>name</code> getter 中的 <code>this</code> 会指向原始对象 <code>person</code>，而不是代理对象 <code>personProxy</code>。这意味着如果在 getter 中访问了其他响应式属性，这些访问将不会触发 Proxy 的拦截，导致依赖收集失败。</p>
        <p><strong>Reflect 的核心作用</strong>是配合 Proxy 使用，确保 <code>this</code> 绑定正确（即 receiver 参数）。</p>
        <pre><code class="language-javascript">const handler = {
  get(target, key, receiver) {
    // 这里的 Reflect.get 保证了 getter 执行时的 this 指向 receiver (即 proxy 对象)
    return Reflect.get(target, key, receiver)
  }
}</code></pre>

        <h2>3. 依赖收集与触发 (Track & Trigger)</h2>
        <p>Vue3 的响应式核心可以概括为两个过程：</p>
        <ul>
          <li><strong>Track (依赖收集)</strong>：在 getter 中进行。当组件渲染或计算属性执行时，会访问响应式数据，此时将当前的副作用函数（Effect）存储到一个全局的 WeakMap 中。</li>
          <li><strong>Trigger (派发更新)</strong>：在 setter 中进行。当数据被修改时，从 WeakMap 中取出对应的副作用函数并执行，从而触发视图更新。</li>
        </ul>
        
        <h3>依赖存储结构</h3>
        <p>依赖关系存储在一个全局的 <code>WeakMap</code> 中，结构如下：</p>
        <ul>
            <li><code>WeakMap&lt;Target, Map&gt;</code>: 键是响应式对象，值是 Map。WeakMap 的 key 是弱引用，不影响垃圾回收。</li>
            <li><code>Map&lt;Key, Set&lt;Effect&gt;&gt;</code>: 键是对象的属性名，值是 Set。</li>
            <li><code>Set&lt;Effect&gt;</code>: 存储该属性对应的所有副作用函数。使用 Set 可以自动去重。</li>
        </ul>

        <h3>Effect 副作用函数</h3>
        <p><code>effect</code> 是响应式系统的核心驱动。它接受一个函数，并立即执行它。在执行过程中，如果访问了响应式数据，该 effect 就会被收集。</p>
        <pre><code class="language-javascript">let activeEffect
function effect(fn) {
  const effectFn = () => {
    activeEffect = effectFn
    fn() // 执行用户函数，触发 getter -> track
    activeEffect = null
  }
  effectFn()
}</code></pre>

        <h2>4. Ref 与 Reactive 的区别</h2>
        <p><code>reactive</code> 用于处理对象类型，而 <code>ref</code> 可以处理基本类型。<code>ref</code> 的本质是创建一个带有 <code>value</code> 属性的对象，通过 <code>Object.defineProperty</code> (getter/setter) 来拦截对 <code>value</code> 的访问。</p>
        <pre><code class="language-javascript">// Ref 的简化实现
function myRef(val) {
  const wrapper = {
    get value() {
      track(wrapper, 'value')
      return val
    },
    set value(newVal) {
      if (newVal !== val) {
        val = newVal
        trigger(wrapper, 'value')
      }
    }
  }
  return wrapper
}</code></pre>
        <p>在模板中使用 <code>ref</code> 时，Vue 会自动解包（Unwrap），所以不需要 <code>.value</code>。但在 JS 代码中，必须通过 <code>.value</code> 访问。</p>

        <h2>5. Computed 与 Watch 原理</h2>
        <p><strong>Computed</strong> 是一种特殊的 effect，它是懒执行的。只有当依赖发生变化时，dirty 标志位才会变脏，下次读取时才会重新计算。</p>
        <p><strong>Watch</strong> 则允许我们监听数据变化并执行回调。它可以配置 <code>immediate</code> 和 <code>deep</code> 选项，还可以通过 <code>flush</code> 选项控制回调的执行时机（pre, post, sync）。</p>

        <h2>6. Vue 3.5 的性能优化</h2>
        <p>在最新的 Vue 3.5 版本中，响应式系统迎来了重大重构：</p>
        <ul>
          <li><strong>内存优化</strong>：通过改变依赖追踪的数据结构，减少了内存占用（据官方称减少了 56%）。</li>
          <li><strong>更快的 Trigger</strong>：优化了依赖触发的逻辑，特别是在大量依赖的场景下。</li>
          <li><strong>双向链表</strong>：内部使用了双向链表来管理 effect 的依赖，使得依赖的添加和删除更加高效。</li>
        </ul>

        <h2>7. 常见面试追问</h2>
        <p>在面试中，面试官往往不会只问“原理是什么”，还会根据你的回答进行追问：</p>
        <ul>
          <li><strong>Q: Proxy 能拦截所有操作吗？</strong><br>A: 大部分可以，但对于一些内置对象（如 Date, Map, Set）的方法调用，需要特殊处理（bind this）。</li>
          <li><strong>Q: Vue3 是如何处理数组的？</strong><br>A: 也是通过 Proxy。但对于 <code>includes</code>, <code>indexOf</code> 等方法进行了重写，以支持查找代理对象或原始对象。</li>
          <li><strong>Q: <code>readonly</code> 是如何实现的？</strong><br>A: 同样使用 Proxy，只是在 <code>set</code> 和 <code>deleteProperty</code> 拦截器中抛出警告并返回 true。</li>
        </ul>

        <h2>8. 总结</h2>
        <p>理解 Proxy 和 Reflect 的配合，以及 WeakMap -> Map -> Set 的依赖存储结构，是掌握 Vue3 响应式的关键。希望本文能帮助你在面试中对答如流。</p>
        <blockquote>“源码是最好的老师。” —— 深入阅读 Vue3 源码能带给你更多启发。</blockquote>
        <p>建议大家可以去 clone Vue3 的源码（packages/reactivity 目录），尝试自己手写一个简易版的响应式系统，这对于理解其原理非常有帮助。</p>
      `,
      // 1. Vue3 响应式原理 - 使用代码/屏幕相关的图
      cover: 'https://picsum.photos/id/0/1200/600',
      coverSmall: 'https://picsum.photos/id/0/600/300',
      date: '2025-01-01', // Placeholder, will be overwritten
      category: '前端面试',
      tags: ['Vue3', '源码分析', '面试题', 'Proxy', 'Reflect'],
      views: 5250,
      readTime: '20 分钟'
    },
    {
      id: 2,
      title: '从零搭建企业级 Nuxt3 项目实战',
      summary: '基于 Nuxt3 + Naive UI + TypeScript + Pinia 搭建现代化的前端项目，包含工程化配置、请求封装、权限管理、SEO 优化、Docker 部署等全链路教程。',
      content: `
        <p>Nuxt3 正式版发布已久，生态也日益成熟。作为 Vue 生态的 SSR 框架首选，Nuxt3 提供了极佳的开发体验和性能表现。本文将带你从零开始搭建一个企业级应用，涵盖从开发到部署的各个环节。</p>

        <h2>1. 项目初始化与规范配置</h2>
        <p>首先，我们使用 nuxi 命令行工具快速创建项目：</p>
        <pre><code class="language-bash">npx nuxi init my-nuxt-app</code></pre>
        <p>在企业级开发中，<strong>ESLint</strong> 和 <strong>Prettier</strong> 是必不可少的。推荐使用 <code>@nuxt/eslint-config</code>，它集成了 Nuxt 官方的最佳实践。</p>
        <p>还需要配置 <code>.editorconfig</code> 以确保不同编辑器下的代码风格一致。</p>
        <pre><code class="language-ini"># .editorconfig
root = true

[*]
charset = utf-8
indent_style = space
indent_size = 2
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true</code></pre>

        <h2>2. 集成 Naive UI 与自动引入</h2>
        <p>Naive UI 是一个非常优秀的 Vue3 组件库，支持 TypeScript，且设计精美。在 Nuxt3 中，我们可以利用 <code>unplugin-auto-import</code> 和 <code>unplugin-vue-components</code> 实现组件的自动按需引入，极大减少样板代码。</p>
        <p>注意：在 SSR 环境下，需要正确配置 <code>@css-render/vue3-ssr</code> 以避免样式闪烁（FOUC）问题。你需要在 plugins 目录下创建一个插件来收集服务端渲染的样式，并将其注入到 HTML 的 head 中。</p>

        <h2>3. 请求封装 (useFetch)</h2>
        <p>Nuxt3 内置了 <code>useFetch</code> 和 <code>$fetch</code>。我们通常需要对其进行二次封装，以处理统一的 Token 注入、错误拦截和响应数据转换。</p>
        <pre><code class="language-typescript">export const useHttp = (url, options) => {
  return useFetch(url, {
    ...options,
    onRequest({ request, options }) {
      // 注入 Token
      const token = useCookie('token')
      if (token.value) {
        options.headers.Authorization = \`Bearer \${token.value}\`
      }
    },
    onResponse({ response }) {
        // 处理响应数据
        if (response._data.code !== 200) {
            // 业务错误处理
        }
    },
    onResponseError({ response }) {
      // 统一错误处理
      if (response.status === 401) {
        const router = useRouter()
        router.push('/login')
      }
    }
  })
}</code></pre>

        <h2>4. 状态管理 (Pinia)</h2>
        <p>Nuxt3 推荐使用 Pinia 进行状态管理。配合 <code>@pinia/nuxt</code> 模块，可以轻松实现状态的持久化和 SSR 同步。</p>
        <pre><code class="language-bash">pnpm add pinia @pinia/nuxt</code></pre>
        <p>在 <code>nuxt.config.ts</code> 中注册模块：</p>
        <pre><code class="language-typescript">export default defineNuxtConfig({
  modules: ['@pinia/nuxt'],
})</code></pre>
        <p>Pinia 的 Setup Store 写法非常符合 Vue3 Composition API 的直觉：</p>
        <pre><code class="language-typescript">export const useUserStore = defineStore('user', () => {
    const user = ref(null)
    const login = async (form) => {
        // ...
    }
    return { user, login }
})</code></pre>
        
        <h2>5. SEO 优化</h2>
        <p>SSR 的核心优势之一就是 SEO。Nuxt3 提供了 <code>useSeoMeta</code> 组合式函数，让我们能够非常方便地设置页面的 Meta 信息。</p>
        <pre><code class="language-typescript">useSeoMeta({
  title: '我的博客',
  description: '这是一个关于前端技术的博客',
  ogTitle: '我的博客',
  ogDescription: '这是一个关于前端技术的博客',
  ogImage: 'https://example.com/image.png',
  twitterCard: 'summary_large_image',
})</code></pre>
        <p>对于动态路由页面，我们可以在 setup 中根据接口返回的数据动态设置 SEO 信息。</p>

        <h2>6. Server API Routes</h2>
        <p>Nuxt3 不仅仅是前端框架，它还内置了一个基于 Nitro 的服务器引擎。我们可以在 <code>server/api</code> 目录下编写后端接口。</p>
        <pre><code class="language-typescript">// server/api/hello.ts
export default defineEventHandler((event) => {
  return {
    hello: 'world'
  }
})</code></pre>
        <p>这使得我们可以轻松实现 BFF 层，或者处理一些需要保密的逻辑（如调用第三方 API 的 Secret Key）。</p>

        <h2>7. 部署与优化</h2>
        <p>最终，我们可以使用 Docker 将应用容器化，并部署到服务器上。Nuxt3 的 Nitro 引擎支持多种部署预设，包括 Node.js、Vercel、Netlify 等。</p>
        <p>Dockerfile 示例：</p>
        <pre><code class="language-dockerfile">FROM node:18-alpine
WORKDIR /app
COPY .output/ .output/
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]</code></pre>
        <p>为了达到极致性能，我们还可以配置 CDN，开启 Brotli 压缩，并利用 ISR (Incremental Static Regeneration) 策略来缓存动态页面。</p>

        <h2>8. 持续集成与交付 (CI/CD)</h2>
        <p>手动部署不仅效率低，而且容易出错。我们可以利用 GitHub Actions 或 GitLab CI 来实现自动化部署。</p>
        <p>一个简单的 GitHub Actions 流程：</p>
        <ol>
          <li>监听 main 分支的代码 push 事件。</li>
          <li>启动 Ubuntu 容器，安装 Node.js 环境。</li>
          <li>执行 <code>pnpm install</code> 和 <code>pnpm build</code>。</li>
          <li>构建 Docker 镜像并推送到镜像仓库（如 Docker Hub 或 Aliyun ACR）。</li>
          <li>SSH 连接到生产服务器，拉取最新镜像并重启容器。</li>
        </ol>
      `,
      // 2. Nuxt3 实战 - 使用笔记本电脑/开发环境相关的图
      cover: 'https://picsum.photos/id/2/1200/600',
      coverSmall: 'https://picsum.photos/id/2/600/300',
      date: '2025-01-01', // Placeholder
      category: '技术分享',
      tags: ['Nuxt3', '实战', '工程化', 'SSR', 'Pinia'],
      views: 3890,
      readTime: '25 分钟'
    },
    {
      id: 3,
      title: '前端性能优化指南：如何让你的页面秒开',
      summary: '从网络传输、资源加载、渲染性能、代码层面等多个维度，系统性地梳理前端性能优化的策略和落地实践。包含大量实战技巧和工具推荐。',
      content: `
        <p>性能优化是前端工程师进阶的必修课。一个高性能的网站不仅能提升用户体验，还能提高 SEO 排名，直接影响转化率。本文将从三个维度系统梳理优化策略。</p>

        <h2>1. 网络层面 (Network)</h2>
        <p>网络请求通常是性能瓶颈的大头。目标是：请求更少、体积更小、速度更快。</p>
        <ul>
          <li><strong>HTTP/2</strong>：利用多路复用，解决浏览器并发限制问题。头部压缩也能减少传输体积。</li>
          <li><strong>CDN 加速</strong>：将静态资源分发到离用户最近的节点，降低延迟。务必配置合理的缓存策略（Cache-Control）。</li>
          <li><strong>Gzip/Brotli 压缩</strong>：开启服务器压缩，大幅减小传输体积。Brotli 相比 Gzip 通常能多压缩 20% 左右。</li>
          <li><strong>DNS 预解析</strong>：使用 <code>&lt;link rel="dns-prefetch"&gt;</code> 提前解析域名，减少 DNS 查询时间。</li>
          <li><strong>HTTP 缓存</strong>：合理利用强缓存（Expires, Cache-Control）和协商缓存（Last-Modified, ETag）。</li>
        </ul>

        <h2>2. 资源加载 (Loading)</h2>
        <p>如何更快地加载资源？</p>
        <ul>
          <li><strong>路由懒加载</strong>：SPA 应用必备，避免首屏加载过大 JS 包。Vue Router 提供了开箱即用的支持。</li>
          <li><strong>组件按需引入</strong>：配合 Tree Shaking，只打包用到的代码。例如使用 Element Plus 或 Naive UI 时。</li>
          <li><strong>图片懒加载</strong>：使用 <code>IntersectionObserver</code> 或原生的 <code>loading="lazy"</code> 属性，仅当图片进入视口时才加载。</li>
          <li><strong>Preload / Prefetch</strong>：对关键资源使用 Preload（如字体、关键 CSS），对未来可能用到的资源使用 Prefetch。</li>
          <li><strong>字体优化</strong>：使用 woff2 格式，并利用 <code>font-display: swap</code> 避免文字闪隐。</li>
        </ul>

        <h3>图片优化实战</h3>
        <p>使用 WebP 格式可以显著减小图片体积。我们可以使用 <code>&lt;picture&gt;</code> 标签来实现降级兼容：</p>
        <pre><code class="language-html">&lt;picture&gt;
  &lt;source srcset="image.webp" type="image/webp"&gt;
  &lt;img src="image.jpg" alt="Description"&gt;
&lt;/picture&gt;</code></pre>

        <h2>3. 渲染层面 (Rendering)</h2>
        <p>减少浏览器的重排（Reflow）和重绘（Repaint），保证 60FPS 的流畅度。</p>
        <ul>
          <li><strong>CSS 动画代替 JS 动画</strong>：利用 GPU 加速（transform, opacity）。</li>
          <li><strong>虚拟列表</strong>：长列表场景下，仅渲染可视区域的 DOM 节点，如使用 <code>vue-virtual-scroller</code>，解决 DOM 节点过多导致的卡顿。</li>
          <li><strong>防抖与节流</strong>：限制高频事件（如 scroll, resize, input）的触发频率。</li>
          <li><strong>requestAnimationFrame</strong>：使用 rAF 来执行动画循环，保证动画流畅度，避免掉帧。</li>
          <li><strong>DOM 操作优化</strong>：使用 DocumentFragment 批量插入 DOM，减少回流次数。</li>
        </ul>
        
        <h2>4. 代码层面与构建优化</h2>
        <ul>
            <li><strong>Tree Shaking</strong>：确保代码中没有无用的死代码。</li>
            <li><strong>Code Splitting</strong>：代码分割，提取公共代码（Vendor Chunk）。</li>
            <li><strong>Web Workers</strong>：将计算密集型任务（如图像处理、大数据计算）放入 Worker 线程，避免阻塞主线程。</li>
        </ul>

        <h2>5. 性能监控</h2>
        <p>没有量化就没有优化。我们可以利用 Lighthouse, Web Vitals, Sentry 等工具来监控应用的性能指标。</p>
        <ul>
            <li><strong>LCP (Largest Contentful Paint)</strong>: 最大内容绘制时间，衡量加载性能。应控制在 2.5s 以内。</li>
            <li><strong>FID (First Input Delay)</strong>: 首次输入延迟，衡量交互性。应控制在 100ms 以内。</li>
            <li><strong>CLS (Cumulative Layout Shift)</strong>: 累积布局偏移，衡量视觉稳定性。应保持在 0.1 以下。</li>
            <li><strong>FCP (First Contentful Paint)</strong>: 首次内容绘制。</li>
            <li><strong>TTFB (Time to First Byte)</strong>: 首字节时间，衡量服务器响应速度。</li>
        </ul>

        <h2>6. 现代图片格式与加载策略</h2>
        <p>图片往往占据了页面带宽的大头。除了 WebP，<strong>AVIF</strong> 是更新、压缩率更高的格式。</p>
        <p>加载策略方面：</p>
        <ul>
            <li><strong>BlurHash</strong>: 在图片加载前展示一个模糊的占位符，提升用户体验。</li>
            <li><strong>响应式图片</strong>: 使用 <code>srcset</code> 和 <code>sizes</code> 属性，根据屏幕宽度加载不同尺寸的图片，避免在移动端加载 4K 大图。</li>
            <li><strong>CDN 图片处理</strong>: 利用 CDN 的实时处理能力，动态裁剪、压缩、转换格式。</li>
        </ul>

        <p>性能优化没有银弹，需要结合具体场景，利用 Lighthouse 等工具进行分析和针对性优化。持续监控和迭代是保持高性能的关键。</p>
      `,
      // 3. 性能优化 - 使用速度/科技感相关的图 (ID 4: Writing/Laptop)
      cover: 'https://picsum.photos/id/4/1200/600',
      coverSmall: 'https://picsum.photos/id/4/600/300',
      date: '2025-01-01', // Placeholder
      category: '前端面试',
      tags: ['性能优化', '浏览器原理', 'HTTP', 'WebWorker'],
      views: 4100,
      readTime: '20 分钟'
    },
    {
      id: 4,
      title: 'TypeScript 高级类型体操：提升代码可维护性',
      summary: '掌握 TypeScript 的泛型、条件类型、映射类型、模板字面量类型等高级特性，编写更加健壮和灵活的类型定义，成为真正的 TS 体操运动员。',
      content: `
        <p>TypeScript 不仅仅是加了类型的 JavaScript。掌握其高级特性，可以让我们写出类型安全且极具扩展性的代码，被称为“类型体操”。很多时候，一个好的类型定义可以省去大量的运行时检查。</p>

        <h2>1. 泛型 (Generics) - 类型的函数</h2>
        <p>泛型允许我们定义函数、接口或类的时候，不预先指定具体的类型，而在使用的时候再指定。它就像是类型的参数，让代码具备了复用性。</p>
        <pre><code class="language-typescript">function identity&lt;T&gt;(arg: T): T {
  return arg;
}
// 使用
const output = identity&lt;string&gt;("myString");</code></pre>
        <p>泛型约束：我们可以使用 <code>extends</code> 关键字限制泛型的范围。</p>
        <pre><code class="language-typescript">interface Lengthwise {
  length: number;
}
function loggingIdentity&lt;T extends Lengthwise&gt;(arg: T): T {
  console.log(arg.length);
  return arg;
}</code></pre>

        <h2>2. 条件类型 (Conditional Types)</h2>
        <p>类似于 JS 中的三元运算符，语法为 <code>T extends U ? X : Y</code>。这是类型运算的基础。</p>
        <pre><code class="language-typescript">type IsString&lt;T&gt; = T extends string ? true : false;
type A = IsString&lt;"hello"&gt;; // true
type B = IsString&lt;123&gt;; // false</code></pre>
        <p>配合 <code>infer</code> 关键字，可以实现强大的类型推导，比如提取函数的返回值类型。</p>
        <pre><code class="language-typescript">type GetReturnType&lt;T&gt; = T extends (...args: any[]) => infer R ? R : any;</code></pre>

        <h2>3. 映射类型 (Mapped Types)</h2>
        <p>用于基于旧类型创建新类型。比如我们常用的 <code>Partial</code> (将所有属性变为可选) 就是基于映射类型实现的。</p>
        <pre><code class="language-typescript">type MyPartial&lt;T&gt; = {
  [P in keyof T]?: T[P];
};</code></pre>
        <p>我们还可以利用 <code>as</code> 子句对键名进行重映射（Key Remapping）。</p>
        <pre><code class="language-typescript">type Getters&lt;T&gt; = {
    [K in keyof T as \`get\${Capitalize&lt;string & K&gt;}\`]: () => T[K]
};</code></pre>

        <h2>4. 模板字面量类型 (Template Literal Types)</h2>
        <p>TS 4.1 引入的强大特性，允许我们对字符串类型进行拼接和模式匹配。</p>
        <pre><code class="language-typescript">type World = "world";
type Greeting = \`hello \${World}\`; // "hello world"</code></pre>
        <p>这在编写 CSS 类名类型检查、路由参数提取等场景下非常有用。</p>

        <h2>5. 工具类型 (Utility Types) 实战</h2>
        <p>熟练使用内置工具类型能事半功倍：</p>
        <ul>
          <li><code>Pick&lt;T, K&gt;</code>: 从 T 中选取一组属性 K。</li>
          <li><code>Omit&lt;T, K&gt;</code>: 从 T 中剔除一组属性 K。</li>
          <li><code>Record&lt;K, T&gt;</code>: 构造一个对象类型，属性键为 K，属性值为 T。</li>
          <li><code>Exclude&lt;T, U&gt;</code>: 从 T 中剔除可以赋值给 U 的类型。</li>
          <li><code>ReturnType&lt;T&gt;</code>: 获取函数返回值类型。</li>
        </ul>
        
        <h2>6. 综合实战：DeepReadonly</h2>
        <p>如何实现一个递归的只读类型？</p>
        <pre><code class="language-typescript">type DeepReadonly&lt;T&gt; = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly&lt;T[P]&gt; : T[P];
};</code></pre>

        <h2>7. 协变与逆变</h2>
        <p>理解协变（Covariance）和逆变（Contravariance）对于理解函数类型的兼容性至关重要。</p>
        <ul>
            <li><strong>协变</strong>：允许子类型赋值给父类型（如对象属性）。简单来说，如果 Dog 是 Animal 的子类，那么 <code>List&lt;Dog&gt;</code> 也是 <code>List&lt;Animal&gt;</code> 的子类。</li>
            <li><strong>逆变</strong>：允许父类型赋值给子类型（主要出现在函数参数中）。这听起来反直觉，但为了保证函数调用的安全性，参数类型必须是逆变的。</li>
        </ul>

        <h2>8. 装饰器 (Decorators) 与元数据</h2>
        <p>虽然装饰器目前在 ES 标准中还处于 Stage 3，但在 TS 中已经广泛使用（如 Angular, NestJS）。</p>
        <pre><code class="language-typescript">function Log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log(\`Calling \${propertyKey} with\`, args);
    return originalMethod.apply(this, args);
  };
}

class Calculator {
  @Log
  add(a: number, b: number) {
    return a + b;
  }
}</code></pre>
        <p>配合 <code>reflect-metadata</code> 库，我们可以在运行时获取类型信息，实现强大的依赖注入系统。</p>

        <p>掌握这些高级特性，你就能在复杂的业务逻辑中游刃有余，构建出健壮的类型系统。建议阅读 <code>type-challenges</code> 仓库来练习更多类型体操题目，每天做一道，水平突飞猛进。</p>
      `,
      // 4. TS 类型体操 - 使用复杂的结构/键盘相关的图 (ID 6: Laptop/Workspace)
      cover: 'https://picsum.photos/id/6/1200/600',
      coverSmall: 'https://picsum.photos/id/6/600/300',
      date: '2025-01-01', // Placeholder
      category: '技术分享',
      tags: ['TypeScript', '最佳实践', '类型系统'],
      views: 2540,
      readTime: '15 分钟'
    }
  ]

  // Generated posts to reach 20 with valid images
  const categories = ['前端面试', '技术分享', '职业规划', '设计', '生活随笔']
  const sampleTags = ['Vue', 'React', 'Node.js', '算法', 'Webpack', 'Vite', 'CSS', '架构', '效率', '职场']
  
  // Templates for generated posts to vary content
  const templates = [
    {
      titlePrefix: '现代前端架构演进',
      contentGenerator: (id: number, category: string) => `
        <p>这是<strong>${category}</strong>专题的深度好文，主要探讨现代前端架构的演进方向。随着 Web 应用的日益复杂，传统的前端架构已经难以满足需求。微前端、Monorepo、Module Federation 等新概念层出不穷。</p>
        <p>本文将结合实际案例，深入浅出地剖析其中的奥秘，并探讨如何在大型团队中落地这些架构模式。</p>
        
        <h2>1. 微前端架构 (Micro-Frontends)</h2>
        <p>微前端的核心思想是将一个庞大的前端应用拆分成多个独立开发、独立部署的子应用。这些子应用可以在运行时通过主应用进行聚合。这不仅解决了巨石应用（Monolith）的维护难题，还让不同团队可以使用不同的技术栈。</p>
        <p>常见的微前端方案包括：</p>
        <ul>
            <li><strong>iframe</strong>: 最古老但隔离性最好的方案，但通信困难，体验欠佳，且存在路由状态同步等问题。</li>
            <li><strong>Single-SPA</strong>: 早期主流方案，通过 JS Entry 加载子应用，需要手动处理样式隔离和 JS 沙箱。</li>
            <li><strong>Module Federation (Webpack 5)</strong>: 目前最热门的方案，允许多个构建之间动态共享模块，实现了真正的运行时代码共享。</li>
            <li><strong>Qiankun</strong>: 基于 Single-SPA 封装，提供了更完善的沙箱机制和预加载功能，是目前国内最流行的微前端框架之一。</li>
            <li><strong>MicroApp</strong>: 京东推出的基于 Web Components 的微前端框架，使用更加简单。</li>
        </ul>
        
        <h3>微前端的挑战</h3>
        <p>虽然微前端带来了很多好处，但也引入了新的复杂性：</p>
        <ul>
          <li><strong>样式隔离</strong>：如何确保子应用的 CSS 不会互相影响？Shadow DOM 是一个解决方案，但也有其局限性。</li>
          <li><strong>公共依赖管理</strong>：如何避免重复加载相同的库（如 React, Vue）？</li>
          <li><strong>通信机制</strong>：子应用之间、子应用与主应用之间如何高效通信？</li>
        </ul>

        <h2>2. Monorepo (单体仓库)</h2>
        <p>Monorepo 策略将多个项目代码存储在一个仓库中。配合 <strong>Turborepo</strong>, <strong>Nx</strong> 或 <strong>Lerna</strong> 等工具，可以极大地提升代码复用率和构建效率。</p>
        <p>Monorepo 的优势：</p>
        <ul>
          <li><strong>统一的工作流</strong>：所有项目共享相同的 lint, build, test 配置。</li>
          <li><strong>原子化提交</strong>：跨项目的修改可以在一个 commit 中完成，方便代码回滚和版本管理。</li>
          <li><strong>依赖管理</strong>：Hoisting 机制可以减少磁盘占用，pnpm workspace 更是将依赖管理做到了极致。</li>
        </ul>
        <pre><code class="language-json">{
  "workspaces": [
    "apps/*",
    "packages/*"
  ]
}</code></pre>

        <h2>3. 构建工具的革新</h2>
        <p>从 Webpack 到 Vite，再到 Turbopack 和 Rspack，构建工具的速度越来越快。Vite 基于 ES Modules，实现了秒级冷启动，彻底改变了开发体验。</p>
        <p>Rust 在前端工具链中的应用越来越广泛，SWC, ESBuild 等工具的出现，让构建速度有了质的飞跃。</p>

        <h2>4. 岛屿架构 (Islands Architecture) 与 Resumability</h2>
        <p>为了解决 hydration 带来的性能开销，<strong>Astro</strong> 推广了岛屿架构，只对交互部分进行 hydration，其余部分保持静态 HTML。</p>
        <p>而 <strong>Qwik</strong> 则提出了 Resumability（可恢复性）的概念，通过序列化状态，使得应用在客户端可以直接“恢复”运行，而无需重新执行 hydration 过程，实现了极致的首屏加载速度。</p>
        
        <h2>5. 状态管理的演进</h2>
        <p>从 MVC 到 Flux，再到现在的原子化状态管理，状态管理库也在不断进化：</p>
        <ul>
            <li><strong>Redux</strong>: 单一数据源，纯函数 reducer，虽然啰嗦但可预测性最强。</li>
            <li><strong>MobX</strong>: 响应式编程，修改数据就像修改普通对象一样简单。</li>
            <li><strong>Recoil/Jotai</strong>: 原子化（Atomic）状态管理，适合细粒度的状态更新，避免不必要的重渲染。</li>
            <li><strong>XState</strong>: 基于有限状态机，适合处理复杂的状态流转逻辑。</li>
        </ul>

        <h2>6. 总结</h2>
        <p>架构没有绝对的好坏，只有适合与否。在选择架构时，需要充分考虑团队规模、业务复杂度以及未来的维护成本。不要为了架构而架构，解决实际问题才是关键。</p>
      `
    },
    {
      titlePrefix: '大厂前端晋升之路',
      contentGenerator: (id: number, category: string) => `
        <p>在 ${category} 领域，如何从初级工程师成长为高级工程师，甚至技术专家？这是很多人关心的问题。职业发展不仅仅是技术的积累，更是思维方式的转变。</p>
        
        <h2>1. 技术深度与广度</h2>
        <p>作为高级工程师，不仅要在某个领域（如 Vue、React、可视化等）有足够深的造诣，还需要具备广阔的技术视野。</p>
        <ul>
            <li><strong>T 型人才</strong>: "一专多能"是基本要求。你需要有一个核心的竞争壁垒，同时对周边技术保持敏感。</li>
            <li><strong>底层原理</strong>: 不仅仅会用 API，更要懂背后的实现原理。比如 React 的 Fiber 架构，Vue 的响应式系统，Node.js 的 Event Loop。</li>
            <li><strong>工程化能力</strong>: 能够搭建高效的开发环境，优化构建流程，编写高质量的测试用例。</li>
        </ul>

        <h2>2. 软技能同样重要</h2>
        <p>除了写代码，沟通能力、团队协作能力、项目管理能力同样决定了你的职业高度。很多时候，技术问题的背后其实是人的问题。</p>
        <blockquote>"一个人可以走得很快，但一群人才能走得更远。"</blockquote>
        <p>学会 Code Review，学会撰写高质量的技术文档，学会指导新人，这些都是晋升的加分项。在会议中能够清晰地表达自己的观点，推动项目进展，更是领导力的体现。</p>

        <h2>3. 系统设计能力</h2>
        <p>面试高级岗位时，System Design 是必考环节。如何设计一个高可用、高性能、可扩展的前端系统？这需要你具备宏观的架构视角。</p>
        <p>你需要考虑：</p>
        <ul>
            <li><strong>组件设计</strong>: 接口设计、复用性、可测试性、单一职责原则。</li>
            <li><strong>状态管理</strong>: Redux vs MobX vs Pinia，何时使用 Context？如何处理复杂的异步数据流？</li>
            <li><strong>性能瓶颈</strong>: 预判可能的性能问题并给出解决方案，如懒加载、缓存策略、SSR 等。</li>
            <li><strong>安全性</strong>: XSS, CSRF 防御，权限控制。</li>
        </ul>

        <h2>4. 业务理解与影响力</h2>
        <p>技术最终是为了业务服务的。高级工程师需要深入理解业务痛点，用技术手段解决业务问题，甚至通过技术创新带来新的业务增长点。</p>
        <p>如何建立影响力？</p>
        <ul>
            <li><strong>开源贡献</strong>: 参与知名开源项目，提升个人知名度。</li>
            <li><strong>技术分享</strong>: 在团队内部或行业会议上进行分享。</li>
            <li><strong>导师机制</strong>: 帮助初级同事成长，建立良好的口碑。</li>
        </ul>

        <h2>5. 简历与面试技巧</h2>
        <p>一份好的简历是敲门砖。不要只是列举你会的技术，要通过 STAR 原则（Situation, Task, Action, Result）来描述你的项目经历，突出你的贡献和成果。</p>
        <p>在面试中，保持自信，逻辑清晰。遇到不会的问题，可以尝试分析思路，展示你的解决问题的能力。</p>

        <h2>6. 保持持续学习</h2>
        <p>前端技术迭代极快。保持好奇心，关注社区动态（GitHub, Twitter, 技术博客），定期复盘总结。建立自己的知识体系，不要被碎片化的信息淹没。</p>
        <p>建议养成写博客的习惯，费曼学习法告诉我们，输出是最好的输入。</p>
      `
    },
    {
      titlePrefix: 'Web 图形学与可视化探索',
      contentGenerator: (id: number, category: string) => `
        <p>数据可视化是 ${category} 领域的一个重要分支。通过图形化的方式展示数据，能让信息传递更高效。随着大屏展示、数字孪生等需求的增加，Web 图形学变得越来越热门。</p>
        
        <h2>1. Canvas vs SVG</h2>
        <p>这是面试中常问的问题。它们的区别主要在于渲染方式和应用场景：</p>
        <ul>
            <li><strong>SVG (Scalable Vector Graphics)</strong>: 基于 XML 的矢量图，是 DOM 节点，支持事件处理器，样式可以用 CSS 控制。适合图标、地图、简单图表等低数据量场景。缩放不失真。</li>
            <li><strong>Canvas</strong>: 基于像素的位图，通过 JS 绘制，是一个画布。性能更好，适合游戏、粒子效果、复杂图表等高数据量（成千上万个点）场景。一旦绘制完成，就变成像素，无法通过 DOM 操作内部元素。</li>
        </ul>

        <h2>2. WebGL 与 Three.js</h2>
        <p>WebGL 让浏览器拥有了调用 GPU 的能力，可以实现炫酷的 3D 效果。但 WebGL 的 API 非常底层，编写起来非常繁琐。</p>
        <p>Three.js 是对 WebGL 的封装，大大降低了开发门槛。它提供了场景、相机、几何体、材质、光照等抽象概念，让我们能像搭积木一样构建 3D 世界。</p>
        <pre><code class="language-javascript">const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );

const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );

camera.position.z = 5;</code></pre>

        <h2>3. WebGPU：下一代图形标准</h2>
        <p>WebGPU 是 WebGL 的继任者，旨在提供更现代的 GPU 访问能力，更好地利用现代 GPU 架构（如 Vulkan, Metal, DirectX 12）。</p>
        <p>相比 WebGL，WebGPU 提供了更低的 CPU 开销和更强大的计算能力（Compute Shaders），这将为 Web 端的 AI 计算和复杂物理模拟打开大门。</p>

        <h2>4. D3.js 数据驱动文档</h2>
        <p>D3.js 是可视化的瑞士军刀。它不提供现成的图表，而是提供操作 DOM 的底层 API，让你能自由构建任何想象得到的图表。</p>
        <p>D3 的核心是 Data Binding（数据绑定），通过 enter(), update(), exit() 的设计模式，优雅地处理数据的增删改。</p>
        
        <h2>5. 可视化设计原则</h2>
        <p>可视化不仅仅是画图，更是一门设计艺术：</p>
        <ul>
            <li><strong>色彩使用</strong>: 避免使用过多的颜色，利用色彩的对比来突出重点。注意色盲友好性。</li>
            <li><strong>信息层级</strong>: 通过大小、位置、颜色深浅来区分信息的重要性。</li>
            <li><strong>交互设计</strong>: 提供 Tooltip、缩放、平移等交互功能，让用户能探索数据细节。</li>
        </ul>

        <h2>6. 实战应用与性能优化</h2>
        <p>在后台管理系统中，我们经常需要用到 ECharts 或 AntV。了解底层的 Canvas/SVG 原理，有助于我们解决复杂的定制化需求。</p>
        <p>在进行大量数据渲染时，要注意性能优化，比如使用离屏 Canvas (OffscreenCanvas)，减少 GPU 通信次数，使用 Instanced Mesh (实例化网格) 等技术。</p>
      `
    },
    {
      titlePrefix: 'Node.js 全栈开发指南',
      contentGenerator: (id: number, category: string) => `
        <p>掌握 Node.js 是前端工程师向全栈迈进的关键一步。在 ${category} 场景下，Node.js 不仅可以用来写脚本，更能构建高性能的服务端应用。</p>

        <h2>1. Node.js 的核心特性</h2>
        <p>Node.js 基于 Chrome V8 引擎，采用事件驱动、非阻塞 I/O 模型。这使得它非常适合处理高并发、I/O 密集型的应用，如实时聊天、流媒体服务等。</p>
        <ul>
          <li><strong>Event Loop</strong>: 理解宏任务和微任务的执行顺序是关键。</li>
          <li><strong>Stream</strong>: 流式处理数据，内存占用低，效率高。</li>
          <li><strong>Buffer</strong>: 处理二进制数据。</li>
        </ul>

        <h2>2. 框架选型：Express vs Koa vs NestJS</h2>
        <ul>
          <li><strong>Express</strong>: 老牌框架，生态最丰富，中间件机制简单直观，但回调地狱问题（虽然 async/await 已解决）和缺乏约束是其缺点。</li>
          <li><strong>Koa</strong>: 由 Express 原班人马打造，更轻量，基于 async/await 的洋葱模型中间件机制非常优雅。</li>
          <li><strong>NestJS</strong>: 受到 Angular 启发的企业级框架，原生支持 TypeScript，大量使用装饰器和依赖注入。结构严谨，适合大型项目。</li>
        </ul>
        <pre><code class="language-typescript">@Controller('cats')
export class CatsController {
  @Get()
  findAll(): string {
    return 'This action returns all cats';
  }
}</code></pre>

        <h2>3. 数据库交互</h2>
        <p>无论 SQL (MySQL, PostgreSQL) 还是 NoSQL (MongoDB, Redis)，Node.js 都有成熟的驱动和 ORM/ODM。</p>
        <ul>
          <li><strong>Prisma</strong>: 新一代 ORM，类型安全，开发者体验极佳。</li>
          <li><strong>TypeORM</strong>: 功能强大，支持多种模式，深受 NestJS 开发者喜爱。</li>
          <li><strong>Mongoose</strong>: MongoDB 的首选 ODM。</li>
        </ul>

        <h2>4. Serverless 与 FaaS</h2>
        <p>Serverless 架构让开发者只需关注业务逻辑，而无需关心服务器的运维。AWS Lambda, Vercel Functions, Cloudflare Workers 是典型的代表。</p>
        <p>Node.js 的冷启动速度快，非常适合作为 Serverless 的运行时。</p>

        <h2>5. BFF (Backend for Frontend)</h2>
        <p>BFF 层作为前端和后端微服务之间的中间层，可以对数据进行聚合、裁剪和格式化，减轻前端逻辑，提升用户体验。GraphQL 是实现 BFF 的绝佳利器。</p>
        
        <h2>6. 微服务架构与 gRPC</h2>
        <p>随着业务规模的扩大，单体应用可能无法满足需求。微服务架构将应用拆分为独立的服务，通过 HTTP 或 gRPC 进行通信。</p>
        <p>gRPC 基于 Protocol Buffers，相比 JSON，数据体积更小，序列化更快，非常适合微服务之间的内部通信。</p>

        <h2>7. 部署与运维</h2>
        <p>使用 PM2 进行进程管理，实现负载均衡和自动重启。配合 Docker 和 K8s，实现容器化部署和弹性伸缩。CI/CD 流水线的搭建也是全栈工程师的必备技能。</p>
      `
    },
    {
      titlePrefix: 'CSS 奇技淫巧与现代布局',
      contentGenerator: (id: number, category: string) => `
        <p>CSS 看似简单，实则博大精深。在 ${category} 中，掌握现代 CSS 布局和特效，能让你的页面焕然一新。</p>

        <h2>1. 布局神器：Flexbox 与 Grid</h2>
        <p>告别 float 和 clear，拥抱现代布局。</p>
        <ul>
          <li><strong>Flexbox (一维布局)</strong>: 适合对齐、分布空间。<code>justify-content</code>, <code>align-items</code> 是高频属性。</li>
          <li><strong>Grid (二维布局)</strong>: 真正的网格布局，适合构建复杂的页面结构。<code>grid-template-columns</code>, <code>grid-area</code> 极其强大。</li>
        </ul>
        <pre><code class="language-css">.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}</code></pre>

        <h2>2. CSS 变量 (Custom Properties)</h2>
        <p>CSS 变量原生支持动态修改，非常适合实现暗黑模式（Dark Mode）和主题切换。</p>
        <pre><code class="language-css">:root {
  --primary-color: #3498db;
}

.button {
  background-color: var(--primary-color);
}</code></pre>

        <h2>3. 容器查询 (Container Queries)</h2>
        <p>媒体查询 (Media Queries) 只能基于视口大小，而容器查询允许我们根据父容器的大小来调整子元素的样式。这是响应式设计的又一次革命。</p>
        <pre><code class="language-css">.container {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .card {
    display: flex;
  }
}</code></pre>

        <h2>4. 预处理器与后处理器</h2>
        <ul>
          <li><strong>Sass/SCSS</strong>: 依然是主流，提供了变量、嵌套、Mixin 等功能，极大提升 CSS 可维护性。</li>
          <li><strong>PostCSS</strong>: CSS 的 Babel，配合 Autoprefixer 自动添加浏览器前缀，配合 Tailwind CSS 实现原子化 CSS。</li>
        </ul>

        <h2>5. CSS-in-JS vs Atomic CSS</h2>
        <p>这也是业界争论已久的话题：</p>
        <ul>
          <li><strong>CSS-in-JS (Styled-components, Emotion)</strong>: 将 CSS 写在 JS 中，彻底解决了样式冲突问题，实现了组件化样式的封装，但有一定的运行时开销。</li>
          <li><strong>Atomic CSS (Tailwind CSS, UnoCSS)</strong>: 通过组合 Utility Classes 来构建界面。开发速度极快，CSS 体积小，但 HTML 会变得冗长。</li>
        </ul>

        <h2>6. 炫酷特效与 Houdini</h2>
        <p>利用 <code>transform</code>, <code>transition</code>, <code>animation</code> 可以制作高性能的动画。配合 <code>clip-path</code>, <code>mask</code>, <code>filter</code> (backdrop-filter) 可以实现各种视觉特效，如毛玻璃效果。</p>
        <p>Houdini 是一组底层 API，让开发者可以直接介入浏览器的渲染引擎（Layout, Paint, Animation Worklet），从而实现 CSS 无法实现的复杂效果。</p>
        
        <h2>7. 可访问性 (Accessibility)</h2>
        <p>Web 应该是对所有人开放的。编写 CSS 时，要注意：</p>
        <ul>
            <li>确保足够的色彩对比度。</li>
            <li>不要仅仅依靠颜色来传递信息。</li>
            <li>支持键盘导航的焦点样式 (<code>:focus-visible</code>)。</li>
            <li>尊重用户的减弱动态效果偏好 (<code>prefers-reduced-motion</code>)。</li>
        </ul>
      `
    },
    {
      titlePrefix: 'AI 辅助编程新纪元',
      contentGenerator: (id: number, category: string) => `
        <p>随着 ChatGPT, GitHub Copilot 等工具的爆发，AI 正在深刻改变 ${category} 领域的工作方式。如何利用 AI 提升效率，成为每个开发者的必修课。</p>
        
        <h2>1. AI 编程助手</h2>
        <p><strong>GitHub Copilot</strong> 已经成为了很多人的结对编程伙伴。它不仅能补全代码，还能根据注释生成函数，甚至解释复杂的正则表达式。</p>
        <p>使用技巧：</p>
        <ul>
            <li>编写清晰、详细的注释作为提示词 (Prompt)。</li>
            <li>保持上下文清晰，打开相关的文件。</li>
            <li>不要盲目接受，AI 生成的代码可能存在 Bug 或安全隐患。</li>
        </ul>

        <h2>2. Prompt Engineering (提示词工程)</h2>
        <p>如何向 AI 提问是一门学问。一个好的 Prompt 应该包含：</p>
        <ul>
            <li><strong>角色设定</strong>: "你是一个资深的前端专家..."</li>
            <li><strong>背景信息</strong>: "我正在使用 Vue3 和 TypeScript..."</li>
            <li><strong>具体任务</strong>: "请帮我重构这段代码，使其更符合 SOLID 原则..."</li>
            <li><strong>输出要求</strong>: "请提供代码示例和简要解释。"</li>
        </ul>

        <h2>3. AI 在测试中的应用</h2>
        <p>编写测试用例通常是枯燥的。AI 可以帮助我们：</p>
        <ul>
            <li>根据代码逻辑自动生成单元测试。</li>
            <li>生成边界测试数据。</li>
            <li>解释测试失败的原因。</li>
        </ul>

        <h2>4. 挑战与伦理</h2>
        <p>虽然 AI 极大提升了效率，但也带来了版权、隐私和代码质量的担忧。我们不能过度依赖 AI，仍需保持对代码的掌控力和批判性思维。</p>
        <p>未来，"AI + 人类" 将是标准的开发模式。谁能更好地驾驭 AI，谁就能在竞争中脱颖而出。</p>
      `
    },
    {
      titlePrefix: 'Web 安全攻防实战',
      contentGenerator: (id: number, category: string) => `
        <p>安全是 Web 应用的生命线。在 ${category} 开发中，忽视安全往往会导致严重的后果。本文将带你了解常见的 Web 攻击手段及防御策略。</p>

        <h2>1. XSS (跨站脚本攻击)</h2>
        <p>攻击者通过在页面中注入恶意脚本，窃取用户 Cookie 或进行钓鱼攻击。</p>
        <p><strong>防御：</strong></p>
        <ul>
            <li><strong>转义</strong>: 对用户输入的所有数据进行 HTML 转义。</li>
            <li><strong>CSP (内容安全策略)</strong>: 限制浏览器只加载可信源的脚本。</li>
            <li><strong>HttpOnly</strong>: 设置 Cookie 的 HttpOnly 属性，禁止 JS 读取敏感 Cookie。</li>
        </ul>

        <h2>2. CSRF (跨站请求伪造)</h2>
        <p>攻击者诱导用户访问恶意网站，利用用户的登录状态向目标网站发送请求（如转账、发帖）。</p>
        <p><strong>防御：</strong></p>
        <ul>
            <li><strong>CSRF Token</strong>: 在表单中添加随机 Token，并在后端验证。</li>
            <li><strong>SameSite Cookie</strong>: 设置 Cookie 的 SameSite 属性为 Strict 或 Lax。</li>
        </ul>

        <h2>3. SQL 注入</h2>
        <p>虽然是后端问题，但全栈开发者必须了解。攻击者通过构造特殊的 SQL 语句，绕过验证或获取数据库数据。</p>
        <p><strong>防御：</strong> 使用参数化查询 (Prepared Statements) 或 ORM，避免直接拼接 SQL 字符串。</p>

        <h2>4. HTTPS 与传输安全</h2>
        <p>HTTPS 是 Web 安全的基石。它通过 SSL/TLS 协议加密传输数据，防止中间人攻击 (MITM)。</p>
        <p>务必配置 HSTS (HTTP Strict Transport Security)，强制浏览器使用 HTTPS 连接。</p>

        <h2>5. 依赖安全</h2>
        <p>现代前端项目依赖成千上万个 npm 包。其中任何一个包出现漏洞，都可能危及整个应用。</p>
        <p>建议定期使用 <code>npm audit</code> 或 Snyk 等工具扫描依赖漏洞，并及时更新。</p>
      `
    }
  ]

  const generatedPosts: BlogPost[] = []
  
  // Pre-defined Picsum Image IDs suitable for tech/blog context
  const fixedImageIds = [
    1, 10, 16, 20, 24, 26, 28, 29, 
    48, 56, 60, 119, 160, 180, 192, 201,
    237, 250, 314, 338, 366, 370 // Added more IDs for more posts
  ]

  for (let i = 5; i <= 30; i++) {
    const category = categories[i % categories.length]
    const template = templates[i % templates.length]
    // Use fixed ID based on index to ensure consistency across reloads
    const imageId = fixedImageIds[i % fixedImageIds.length]
    
    generatedPosts.push({
      id: i,
      title: `${template.titlePrefix} - 第 ${i} 期：${category} 深度解析`,
      summary: `本期我们将深入探讨 ${category} 领域。${template.titlePrefix} 是每位开发者都应关注的话题。点击阅读全文，获取更多干货。`,
      content: template.contentGenerator(i, category),
      cover: `https://picsum.photos/id/${imageId}/1200/600`,
      coverSmall: `https://picsum.photos/id/${imageId}/600/300`,
      date: '2025-01-01', // Placeholder
      category: category,
      tags: [sampleTags[i % sampleTags.length], sampleTags[(i + 3) % sampleTags.length]],
      views: 500 + i * 123,
      readTime: `${15 + (i % 10)} 分钟`
    })
  }

  let posts = [...basePosts, ...generatedPosts]

  // Generate 20 random dates in 2025
  const generateRandomDate2025 = () => {
    const start = new Date('2025-01-01').getTime()
    const end = new Date('2025-12-31').getTime()
    return new Date(start + Math.random() * (end - start))
  }

  // Generate sorted dates (descending)
  const sortedDates = Array.from({ length: posts.length }, generateRandomDate2025)
    .sort((a, b) => b.getTime() - a.getTime())
    .map(date => date.toISOString().split('T')[0])

  // Assign dates to posts to ensure newest is first
  posts = posts.map((post, index) => ({
    ...post,
    date: sortedDates[index]
  }))

  const allTags = [...new Set(posts.flatMap(post => post.tags))]

  return {
    userProfile,
    posts,
    categories,
    allTags
  }
}
