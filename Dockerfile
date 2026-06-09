# 使用 Amazon ECR Public 镜像源替代 Docker Hub 以避免国内镜像失效问题
FROM public.ecr.aws/docker/library/node:20-slim AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

# 构建阶段
FROM base AS build
WORKDIR /app

# 先复制依赖定义文件以利用缓存
COPY frontend/package.json ./

# 配置 npm 镜像源以加速安装
RUN pnpm config set registry https://registry.npmmirror.com

# 安装依赖
RUN pnpm install

# 复制其余源代码
COPY frontend ./

# 构建应用
RUN pnpm run build

# 运行阶段
FROM base
WORKDIR /app

# 复制构建产物
COPY --from=build /app/.output /app/.output

# 暴露端口
EXPOSE 3000

# 启动命令
CMD [ "node", ".output/server/index.mjs" ]
