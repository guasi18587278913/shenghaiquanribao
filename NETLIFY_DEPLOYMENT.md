# Netlify 部署指南

## 为什么选择 Netlify

1. **国内访问友好**：全球CDN节点，包含亚洲节点
2. **免费额度充足**：每月100GB带宽，300分钟构建时间
3. **部署简单**：支持Git自动部署和CLI手动部署
4. **静态站点优化**：专为静态站点设计，性能卓越

## 部署前准备

### 1. 环境要求
- Node.js 18.x 或更高版本
- npm 或 yarn 包管理器
- Git（可选，用于自动部署）

### 2. 项目检查
```bash
# 运行部署前检查
npm run pre-deploy

# 本地测试构建
npm run build
npm run export
```

## 部署方式

### 方式一：使用部署脚本（推荐）

最简单的部署方式，只需运行：

```bash
# 执行部署脚本
./deploy.sh

# 选择 1 (Netlify)
```

脚本会自动：
1. 安装依赖
2. 运行部署前检查
3. 构建项目
4. 导出静态文件
5. 部署到Netlify

### 方式二：Netlify CLI 手动部署

#### 安装 Netlify CLI
```bash
# 全局安装
npm install -g netlify-cli

# 或使用 npx（无需安装）
npx netlify deploy
```

#### 登录 Netlify
```bash
# 登录账号
netlify login

# 会打开浏览器进行授权
```

#### 部署项目
```bash
# 构建项目
npm run build

# 导出静态文件
npm run export

# 部署到Netlify
netlify deploy --prod --dir=out

# 或使用npm脚本
npm run deploy:netlify
```

### 方式三：Git 自动部署（推荐用于持续部署）

#### 1. 推送代码到 GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/ai-daily-report.git
git push -u origin main
```

#### 2. 在 Netlify 控制台导入项目
1. 访问 [https://app.netlify.com](https://app.netlify.com)
2. 点击 "Import an existing project"
3. 选择 GitHub
4. 授权并选择你的仓库
5. 配置构建设置：
   - Build command: `npm run build && npm run export`
   - Publish directory: `out`
   - Node version: `18`

#### 3. 自动部署
- 每次推送到 main 分支都会自动触发部署
- Pull Request 会创建预览部署

## 配置优化

### 1. 环境变量
在 Netlify 控制台设置环境变量：
- `NODE_ENV`: production
- `NEXT_PUBLIC_SITE_URL`: 你的网站地址

### 2. 自定义域名
1. 在 Netlify 控制台 > Domain settings
2. 添加自定义域名
3. 配置 DNS 记录：
   - A 记录：75.2.60.5
   - CNAME：your-site.netlify.app

### 3. 性能优化
netlify.toml 已配置：
- 静态资源缓存
- 安全头部
- 压缩优化
- CDN 分发

## 部署后验证

### 检查部署状态
```bash
# 查看站点信息
netlify status

# 查看部署日志
netlify deploy --list

# 打开站点
netlify open
```

### 访问你的网站
部署成功后，你会获得：
1. Netlify 默认域名：`https://your-site-name.netlify.app`
2. 自定义域名（如果配置）

## 常见问题

### 1. 构建失败
```bash
# 清理缓存重试
rm -rf .next out node_modules
npm install
npm run build && npm run export
```

### 2. 404 错误
确保 netlify.toml 中配置了正确的重定向规则

### 3. 中文字符显示问题
已在 netlify.toml 中设置 UTF-8 编码

### 4. 部署速度慢
可以考虑：
- 使用 Netlify 的构建缓存
- 优化依赖包大小
- 使用增量静态生成

## 更新内容

### 方式一：CLI 更新
```bash
# 修改内容后
npm run build && npm run export
netlify deploy --prod --dir=out
```

### 方式二：Git 更新（如果配置了自动部署）
```bash
git add .
git commit -m "Update content"
git push
```

## 监控和分析

### Netlify Analytics
在控制台查看：
- 访问量统计
- 带宽使用
- 构建时间
- 错误日志

### 设置通知
1. 部署成功/失败通知
2. 表单提交通知
3. 带宽警告

## 备份和回滚

### 查看部署历史
```bash
netlify deploy --list
```

### 回滚到之前版本
在 Netlify 控制台：
1. Deploys 标签
2. 选择要回滚的版本
3. 点击 "Publish deploy"

## 支持

- Netlify 文档：[https://docs.netlify.com](https://docs.netlify.com)
- 社区论坛：[https://answers.netlify.com](https://answers.netlify.com)
- 项目问题：在 GitHub 提交 Issue

## 快速命令参考

```bash
# 安装 CLI
npm i -g netlify-cli

# 登录
netlify login

# 初始化站点
netlify init

# 部署
netlify deploy --prod --dir=out

# 查看状态
netlify status

# 打开控制台
netlify open

# 查看日志
netlify logs

# 本地测试
netlify dev
```

## 下一步

1. ✅ 完成部署
2. 📝 配置自定义域名
3. 🔒 启用 HTTPS（自动）
4. 📊 设置分析工具
5. 🔔 配置部署通知