# 个人博客项目 (Personal Blog)

这是一个基于 **Nuxt 3** + **Vue 3** + **TypeScript** + **SCSS** + **Naive UI** 的个人博客网站。
项目完全容器化，支持一键启动。

## 🛠 技术栈
- **Frontend Framework**: Nuxt 3 (Vue 3)
- **UI Library**: Naive UI
- **Styling**: SCSS
- **Language**: TypeScript
- **Package Manager**: pnpm
- **Containerization**: Docker

## 🚀 启动指南 (How to Run)

### 方式一：Docker 启动（推荐）

1. 确保您的电脑上已安装并启动 **Docker Desktop**。
2. 在项目根目录下打开终端。
3. 执行以下命令启动项目：

   ```bash
   docker-compose up -d --build
   ```

4. 等待容器构建并启动完成（首次构建可能需要几分钟）。

### 方式二：本地开发启动 (Local Development)

如果您需要在本地进行开发调试，请确保已安装 **Node.js** (推荐 v18+) 和 **pnpm**。

1. 进入前端目录：
   ```bash
   cd frontend
   ```

2. 安装依赖：
   ```bash
   pnpm install
   ```

3. 启动开发服务器：
   ```bash
   pnpm dev
   ```

4. 访问开发地址：http://localhost:3000

## ❓ 常见问题 (Troubleshooting)

### Q: 运行 pnpm 命令时报错 "禁止运行脚本"
如果遇到类似以下的错误：
```
pnpm : 无法加载文件 ...\pnpm.ps1，因为在此系统上禁止运行脚本。
```

**解决方法**：
这是 PowerShell 的安全策略导致的。请以**管理员身份**打开 PowerShell，并执行以下命令之一：

- **方案 A（推荐，长期有效）**：
  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
  ```

- **方案 B（临时有效）**：
  ```powershell
  Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
  ```

执行后再次运行 `pnpm dev` 即可。

## 🔗 服务地址 (Services)

- **前端页面**: http://localhost:3000

## 📂 项目结构

- `frontend/`: 前端源代码
- `docker-compose.yml`: Docker 编排文件
- `README.md`: 项目说明文档

## ✨ 功能特性

- **首页**: 展示欢迎信息和统计数据。
- **博客列表**: 展示文章列表，支持点击进入详情。
- **博客详情**: 展示文章详细内容。
- **关于页**: 个人简介。
- **响应式设计**: 完美适配 PC 和 移动端。
