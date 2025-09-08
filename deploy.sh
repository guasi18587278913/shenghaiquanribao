#!/bin/bash

# AI日报网站一键部署脚本
# 支持部署到Vercel

echo "🚀 AI日报网站部署脚本"
echo "========================"
echo ""

# 检查Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 未安装Node.js，请先安装Node.js (https://nodejs.org/)"
    exit 1
fi

echo "✅ Node.js版本: $(node -v)"

# 检查npm
if ! command -v npm &> /dev/null; then
    echo "❌ 未安装npm"
    exit 1
fi

echo "✅ npm版本: $(npm -v)"

# 安装依赖
echo ""
echo "📦 安装项目依赖..."
npm install

# 运行部署前检查
echo ""
echo "🔍 运行部署前检查..."
npm run pre-deploy

if [ $? -ne 0 ]; then
    echo "❌ 部署前检查失败，请修复问题后重试"
    exit 1
fi

# 选择部署平台
echo ""
echo "请选择部署平台："
echo "1. Netlify (推荐，国内访问友好)"
echo "2. Vercel"
echo "3. 只构建，不部署"
echo "4. 退出"
echo ""
read -p "请输入选择 (1-4): " choice

case $choice in
    1)
        echo ""
        echo "🚀 部署到Netlify..."
        
        # 检查是否安装了Netlify CLI
        if ! command -v netlify &> /dev/null; then
            echo "未安装Netlify CLI，正在安装..."
            npm i -g netlify-cli
        fi
        
        echo ""
        echo "开始部署..."
        echo "如果是首次部署，请按照提示："
        echo "1. 登录Netlify账号 (如没有账号，会提示创建)"
        echo "2. 选择创建新站点或链接到现有站点"
        echo "3. 确认部署设置"
        echo ""
        
        # 先构建项目
        echo "📦 构建项目..."
        npm run build
        
        if [ $? -eq 0 ]; then
            echo "✅ 构建成功！"
            
            # 导出静态文件
            echo "📤 导出静态文件..."
            npm run export
            
            if [ $? -eq 0 ]; then
                echo "✅ 导出成功！"
                
                # 部署到Netlify
                echo "🚀 开始部署到Netlify..."
                netlify deploy --prod --dir=out
                
                if [ $? -eq 0 ]; then
                    echo ""
                    echo "✅ 部署成功！"
                    echo "你可以通过以下命令查看站点信息："
                    echo "netlify status"
                    echo ""
                    echo "或访问Netlify控制台："
                    echo "https://app.netlify.com"
                else
                    echo "❌ 部署失败，请检查错误信息"
                fi
            else
                echo "❌ 导出失败，请检查错误信息"
            fi
        else
            echo "❌ 构建失败，请检查错误信息"
        fi
        ;;
        
    2)
        echo ""
        echo "🚀 部署到Vercel..."
        
        # 检查是否安装了Vercel CLI
        if ! command -v vercel &> /dev/null; then
            echo "未安装Vercel CLI，正在安装..."
            npm i -g vercel
        fi
        
        echo ""
        echo "开始部署..."
        echo "如果是首次部署，请按照提示："
        echo "1. 登录Vercel账号"
        echo "2. 选择项目设置"
        echo "3. 确认部署"
        echo ""
        
        vercel --prod
        
        if [ $? -eq 0 ]; then
            echo ""
            echo "✅ 部署成功！"
            echo "请访问Vercel控制台查看你的网站地址"
            echo "https://vercel.com/dashboard"
        else
            echo "❌ 部署失败，请检查错误信息"
        fi
        ;;
        
    3)
        echo ""
        echo "🏗️  构建项目..."
        npm run build
        
        if [ $? -eq 0 ]; then
            echo ""
            echo "✅ 构建成功！"
            echo "构建产物位于 .next 目录"
            
            echo ""
            echo "📤 导出静态文件..."
            npm run export
            
            if [ $? -eq 0 ]; then
                echo "✅ 导出成功！"
                echo "静态文件位于 out 目录"
                echo "你可以将 out 目录的内容部署到任何静态托管服务"
            else
                echo "❌ 导出失败，请检查错误信息"
            fi
        else
            echo "❌ 构建失败，请检查错误信息"
        fi
        ;;
        
    4)
        echo "退出部署"
        exit 0
        ;;
        
    *)
        echo "无效的选择"
        exit 1
        ;;
esac

echo ""
echo "========================"
echo "部署脚本执行完成"