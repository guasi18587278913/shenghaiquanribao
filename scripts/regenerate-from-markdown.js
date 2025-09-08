#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 从原始Markdown重新生成JSON
function regenerateFromMarkdown(dateStr) {
    // 查找原始Markdown文件
    const possiblePaths = [
        path.join(__dirname, `../daily/${dateStr}.md`),
        path.join(__dirname, `../历史日报整理/原始文档/${dateStr}.md`),
        path.join(__dirname, `../历史日报整理/已整理/${dateStr}.md`)
    ];
    
    let mdPath = null;
    for (const p of possiblePaths) {
        if (fs.existsSync(p)) {
            mdPath = p;
            break;
        }
    }
    
    if (!mdPath) {
        console.log(`找不到 ${dateStr} 的Markdown文件`);
        return false;
    }
    
    console.log(`找到Markdown文件: ${mdPath}`);
    
    // 备份现有JSON
    const jsonPath = path.join(__dirname, `../data/${dateStr}.json`);
    if (fs.existsSync(jsonPath)) {
        const backupPath = jsonPath + '.backup-before-regenerate';
        fs.copyFileSync(jsonPath, backupPath);
        console.log(`备份现有JSON到: ${path.basename(backupPath)}`);
    }
    
    // 运行转换脚本
    try {
        execSync(`node ${path.join(__dirname, 'convert-md-to-json.js')} ${mdPath}`, {
            stdio: 'inherit'
        });
        console.log(`✅ 成功重新生成: ${dateStr}`);
        return true;
    } catch (error) {
        console.error(`重新生成失败: ${error.message}`);
        return false;
    }
}

// 主函数
function main() {
    const args = process.argv.slice(2);
    
    if (args.length === 0) {
        console.log('用法: node regenerate-from-markdown.js <date>');
        console.log('示例: node regenerate-from-markdown.js 2025-07-10');
        return;
    }
    
    const dateStr = args[0];
    console.log(`准备重新生成 ${dateStr} 的数据...\n`);
    regenerateFromMarkdown(dateStr);
}

main();