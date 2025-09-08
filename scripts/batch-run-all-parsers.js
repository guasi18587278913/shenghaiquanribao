const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 获取所有解析脚本
const scriptsDir = path.join(__dirname);
const allScripts = fs.readdirSync(scriptsDir)
    .filter(file => file.startsWith('parse-2025-') && file.endsWith('-detailed.js'))
    .sort();

console.log(`📊 找到 ${allScripts.length} 个解析脚本\n`);

// 分批处理配置
const BATCH_SIZE = 5;
const batches = [];
for (let i = 0; i < allScripts.length; i += BATCH_SIZE) {
    batches.push(allScripts.slice(i, i + BATCH_SIZE));
}

// 统计信息
let successCount = 0;
let failCount = 0;
const failedScripts = [];

// 执行函数
async function runBatch(batch, batchIndex) {
    console.log(`\n🚀 执行第 ${batchIndex + 1}/${batches.length} 批（${batch.length} 个脚本）`);
    console.log('─'.repeat(50));
    
    for (const script of batch) {
        const date = script.match(/\d{4}-\d{2}-\d{2}/)[0];
        const scriptPath = path.join(scriptsDir, script);
        const jsonPath = path.join(__dirname, '..', 'data', `${date}.json`);
        
        try {
            // 检查是否已有备份
            const backupExists = fs.existsSync(`${jsonPath}.backup-detailed-parse`);
            
            console.log(`\n📝 [${date}] 执行解析脚本...`);
            if (backupExists) {
                console.log(`   ✓ 已有备份文件`);
            }
            
            // 执行脚本
            execSync(`node "${scriptPath}"`, { 
                stdio: 'pipe',
                encoding: 'utf8'
            });
            
            // 验证生成的JSON
            if (fs.existsSync(jsonPath)) {
                const jsonContent = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
                const sectionCount = Object.keys(jsonContent.sections || {}).length;
                let itemCount = 0;
                
                for (const section of Object.values(jsonContent.sections || {})) {
                    itemCount += (section.parsed || []).length;
                }
                
                console.log(`   ✅ 成功! ${sectionCount} 个板块, ${itemCount} 项内容`);
                successCount++;
            } else {
                throw new Error('JSON文件未生成');
            }
            
        } catch (error) {
            console.log(`   ❌ 失败: ${error.message}`);
            failCount++;
            failedScripts.push(script);
        }
    }
}

// 主执行流程
async function main() {
    console.log('🔄 开始批量运行所有解析脚本...\n');
    console.log('说明：');
    console.log('- 每个脚本会自动备份原有JSON文件');
    console.log('- 分批执行，每批5个脚本');
    console.log('- 执行完成后会显示统计信息\n');
    
    const startTime = Date.now();
    
    // 顺序执行每批
    for (let i = 0; i < batches.length; i++) {
        await runBatch(batches[i], i);
        
        // 批次间暂停（避免系统负载过高）
        if (i < batches.length - 1) {
            console.log('\n⏸  暂停2秒...');
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
    }
    
    // 统计结果
    const duration = ((Date.now() - startTime) / 1000).toFixed(1);
    
    console.log('\n' + '═'.repeat(50));
    console.log('📊 执行完成！统计信息：');
    console.log('─'.repeat(50));
    console.log(`✅ 成功: ${successCount} 个`);
    console.log(`❌ 失败: ${failCount} 个`);
    console.log(`⏱  耗时: ${duration} 秒`);
    
    if (failedScripts.length > 0) {
        console.log('\n失败的脚本：');
        failedScripts.forEach(script => {
            console.log(`  - ${script}`);
        });
    }
    
    // 更新索引文件
    console.log('\n📝 更新索引文件...');
    try {
        execSync('node scripts/sync-index.js', { stdio: 'inherit' });
        console.log('✅ 索引文件更新成功');
    } catch (error) {
        console.log('❌ 索引文件更新失败');
    }
}

// 运行
main().catch(console.error);