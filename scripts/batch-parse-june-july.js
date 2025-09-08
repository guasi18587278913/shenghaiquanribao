#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// 6月需要处理的日期（已创建脚本的标记为done）
const juneDates = [
    { date: '2025-06-01', done: true },
    { date: '2025-06-02', done: true },  // 已创建
    { date: '2025-06-03', done: true },  // 已创建
    { date: '2025-06-04', done: true },  // 已创建
    { date: '2025-06-05', done: true },  // 已创建
    { date: '2025-06-06', done: true },  // 已创建
    { date: '2025-06-07', done: true },  // 已创建
    { date: '2025-06-08', done: true },  // 已创建
    { date: '2025-06-09', done: true },  // 已创建
    { date: '2025-06-10', done: true },  // 已创建
    { date: '2025-06-11', done: true },  // 已创建
    { date: '2025-06-12', done: true },
    { date: '2025-06-13', done: true },
    { date: '2025-06-14', done: false },
    { date: '2025-06-15', done: false },
    { date: '2025-06-16', done: true },
    { date: '2025-06-17', done: true },
    { date: '2025-06-18', done: false },
    { date: '2025-06-19', done: false },
    { date: '2025-06-20', done: false },
    { date: '2025-06-21', done: false },
    { date: '2025-06-22', done: false },
    { date: '2025-06-23', done: false },
    { date: '2025-06-24', done: false },
    { date: '2025-06-25', done: true },
    { date: '2025-06-26', done: true },
    { date: '2025-06-27', done: false },
    { date: '2025-06-28', done: false },
    { date: '2025-06-29', done: false },
    { date: '2025-06-30', done: false },
];

// 7月需要处理的日期
const julyDates = [
    { date: '2025-07-01', done: false },
    { date: '2025-07-02', done: true },
    { date: '2025-07-03', done: true },
    { date: '2025-07-04', done: true },
    { date: '2025-07-05', done: false },
    { date: '2025-07-06', done: false },
    { date: '2025-07-07', done: true },
    { date: '2025-07-08', done: true },
    { date: '2025-07-09', done: true },
    { date: '2025-07-10', done: true },
    { date: '2025-07-11', done: false },
    { date: '2025-07-12', done: false },
    { date: '2025-07-13', done: false },
    { date: '2025-07-14', done: true },
    { date: '2025-07-15', done: true },
    { date: '2025-07-16', done: true },
    { date: '2025-07-17', done: true },
    { date: '2025-07-18', done: false },
    { date: '2025-07-19', done: false },
    { date: '2025-07-20', done: false },
    { date: '2025-07-21', done: true },
    { date: '2025-07-22', done: true },
    { date: '2025-07-23', done: true },
    { date: '2025-07-24', done: true },
    { date: '2025-07-25', done: false },
    { date: '2025-07-26', done: false },
    { date: '2025-07-27', done: false },
    { date: '2025-07-28', done: true },
    { date: '2025-07-29', done: true },
    { date: '2025-07-30', done: true },
    { date: '2025-07-31', done: true },
];

// 执行已创建的解析脚本
function executeParseScripts() {
    console.log('🚀 开始执行6月和7月的独立解析脚本...\n');
    
    const allDates = [...juneDates, ...julyDates];
    let successCount = 0;
    let skipCount = 0;
    let errorCount = 0;
    
    for (const { date, done } of allDates) {
        const scriptName = `parse-${date}-detailed.js`;
        const scriptPath = path.join(__dirname, scriptName);
        
        if (!done) {
            console.log(`⏭️  跳过 ${date} - 脚本尚未创建`);
            skipCount++;
            continue;
        }
        
        if (!fs.existsSync(scriptPath)) {
            console.log(`❌ ${date} - 脚本文件不存在: ${scriptName}`);
            errorCount++;
            continue;
        }
        
        try {
            console.log(`📝 执行 ${date} 解析脚本...`);
            execSync(`node ${scriptPath}`, { stdio: 'inherit' });
            successCount++;
        } catch (error) {
            console.error(`❌ ${date} 执行失败:`, error.message);
            errorCount++;
        }
    }
    
    console.log('\n📊 执行统计:');
    console.log(`✅ 成功: ${successCount} 个`);
    console.log(`⏭️  跳过: ${skipCount} 个`);
    console.log(`❌ 失败: ${errorCount} 个`);
    
    // 列出未创建脚本的日期
    const pendingDates = allDates.filter(d => !d.done);
    if (pendingDates.length > 0) {
        console.log('\n📋 待创建脚本的日期:');
        pendingDates.forEach(d => console.log(`  - ${d.date}`));
    }
}

// 检查哪些日期有原始markdown文档
function checkAvailableMarkdowns() {
    console.log('\n📚 检查可用的原始文档...\n');
    
    const docsPath = path.join(__dirname, '..', '历史日报整理', '原始文档');
    const allDates = [...juneDates, ...julyDates];
    
    for (const { date } of allDates) {
        const mdFile = path.join(docsPath, `${date}.md`);
        const hasDoc = fs.existsSync(mdFile);
        console.log(`${hasDoc ? '✅' : '❌'} ${date}.md ${hasDoc ? '存在' : '缺失'}`);
    }
}

// 主函数
function main() {
    const args = process.argv.slice(2);
    
    if (args.includes('--check')) {
        checkAvailableMarkdowns();
    } else if (args.includes('--execute')) {
        executeParseScripts();
    } else {
        console.log('批量解析脚本管理工具');
        console.log('\n使用方法:');
        console.log('  node batch-parse-june-july.js --execute  执行所有已创建的解析脚本');
        console.log('  node batch-parse-june-july.js --check    检查原始文档可用性');
        console.log('\n当前状态:');
        const totalDates = juneDates.length + julyDates.length;
        const completedDates = [...juneDates, ...julyDates].filter(d => d.done).length;
        console.log(`  总计: ${totalDates} 天`);
        console.log(`  已创建脚本: ${completedDates} 个`);
        console.log(`  待创建脚本: ${totalDates - completedDates} 个`);
    }
}

main();