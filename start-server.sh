#!/bin/bash

# AI日报网站启动脚本
echo "🚀 启动AI日报网站..."

# 进入项目目录
cd "/Users/yadong/Desktop/产品开发/AI日报可视化"

# 检查并终止现有的Next.js进程
echo "📋 检查现有服务器进程..."
pkill -f "next dev" 2>/dev/null || true
sleep 2

# 清除缓存
echo "🧹 清除缓存..."
rm -rf .next

# 启动开发服务器
echo "🌟 启动开发服务器..."
echo "访问地址: http://localhost:3000"
echo "按 Ctrl+C 停止服务器"
echo "================================="

npm run dev