const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 需要更新的日期列表
const datesToUpdate = [
    '2025-06-13',
    '2025-06-16', 
    '2025-06-17',
    '2025-06-25',
    '2025-06-26'
];

// 运行所有更新的脚本
async function runUpdatedScripts() {
    console.log('🚀 开始运行更新后的解析脚本...\n');
    
    for (const date of datesToUpdate) {
        const scriptPath = path.join(__dirname, `parse-${date}-detailed.js`);
        
        if (!fs.existsSync(scriptPath)) {
            console.log(`⚠️  ${date} 脚本不存在，跳过`);
            continue;
        }
        
        try {
            console.log(`📝 执行 ${date} 解析脚本...`);
            execSync(`node ${scriptPath}`, { stdio: 'inherit' });
        } catch (error) {
            console.error(`❌ ${date} 执行失败:`, error.message);
        }
    }
    
    console.log('\n✅ 所有脚本执行完成');
}

// 执行
runUpdatedScripts();