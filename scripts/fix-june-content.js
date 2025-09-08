const fs = require('fs');
const path = require('path');

// 6月份所有日期
const juneDates = [
    '2025-06-01', '2025-06-02', '2025-06-03', '2025-06-04', '2025-06-05',
    '2025-06-06', '2025-06-07', '2025-06-08', '2025-06-09', '2025-06-10',
    '2025-06-11', '2025-06-12', '2025-06-13', '2025-06-14', '2025-06-15',
    '2025-06-16', '2025-06-17', '2025-06-18', '2025-06-19', '2025-06-20',
    '2025-06-21', '2025-06-22', '2025-06-23', '2025-06-24', '2025-06-25',
    '2025-06-26', '2025-06-27', '2025-06-28', '2025-06-29', '2025-06-30'
];

// 解析内容并生成完整的parsed数组
function parseContent(content, sectionName) {
    if (!content || content.trim() === '') {
        return [];
    }

    const parsed = [];
    
    // 对于"今日热点 TOP 3"板块
    if (sectionName === '今日热点 TOP 3') {
        // 提取主要内容，保留完整文本
        parsed.push({
            title: '今日要闻',
            content: content,
            source: null
        });
    }
    // 对于"工具动态"板块
    else if (sectionName === '工具动态') {
        const items = [];
        
        // 尝试解析工具相关内容
        const toolPatterns = [
            /(\w+[\w\s]*(?:AI|Claude|GPT|Cursor|Gemini|API|工具|模型|插件)[^。；！？\n]*[。；！？])/g,
            /([^。；！？\n]*(?:发布|更新|升级|推出|上线)[^。；！？\n]*[。；！？])/g
        ];
        
        for (const pattern of toolPatterns) {
            const matches = content.match(pattern);
            if (matches) {
                matches.forEach(match => {
                    if (match.trim() && !items.some(item => item.includes(match.trim()))) {
                        items.push(match.trim());
                    }
                });
            }
        }
        
        // 如果没有找到具体项，至少保留原始内容的一部分
        if (items.length === 0 && content.length > 0) {
            const sentences = content.match(/[^。；！？\n]+[。；！？]/g) || [];
            items.push(...sentences.slice(0, 3).map(s => s.trim()));
        }
        
        parsed.push({
            type: 'topic',
            title: '工具更新',
            items: items.slice(0, 5), // 最多保留5个项目
            source: null
        });
    }
    // 对于其他板块
    else {
        // 尝试提取有意义的内容段落
        const paragraphs = content.split(/\n\n+/).filter(p => p.trim().length > 20);
        
        if (paragraphs.length > 0) {
            paragraphs.slice(0, 3).forEach((para, index) => {
                parsed.push({
                    title: `要点${index + 1}`,
                    content: para.trim(),
                    source: null
                });
            });
        }
    }
    
    return parsed;
}

// 修复单个JSON文件
function fixJsonFile(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(content);
        
        let hasChanges = false;
        
        // 检查并修复每个板块
        if (data.sections) {
            for (const [sectionName, sectionData] of Object.entries(data.sections)) {
                // 如果raw字段有内容但parsed为空或不完整
                if (sectionData.raw && sectionData.raw.trim() !== '') {
                    if (!sectionData.parsed || sectionData.parsed.length === 0 || 
                        (sectionData.parsed.length === 1 && !sectionData.parsed[0].content)) {
                        
                        // 重新解析内容
                        const newParsed = parseContent(sectionData.raw, sectionName);
                        if (newParsed.length > 0) {
                            sectionData.parsed = newParsed;
                            hasChanges = true;
                            console.log(`  - 修复 ${sectionName} 板块: 生成 ${newParsed.length} 个解析项`);
                        }
                    }
                }
            }
        }
        
        // 如果有修改，保存文件
        if (hasChanges) {
            // 备份原文件
            const backupPath = filePath + '.backup-content-fix';
            if (!fs.existsSync(backupPath)) {
                fs.copyFileSync(filePath, backupPath);
            }
            
            // 保存修复后的文件
            fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
            return true;
        }
        
        return false;
    } catch (error) {
        console.error(`  ❌ 处理文件失败: ${error.message}`);
        return false;
    }
}

// 主函数
function main() {
    console.log('开始修复6月份JSON文件的内容问题...\n');
    
    let fixedCount = 0;
    let skippedCount = 0;
    let errorCount = 0;
    
    for (const dateStr of juneDates) {
        const jsonPath = path.join(__dirname, '..', 'data', `${dateStr}.json`);
        
        console.log(`处理 ${dateStr}:`);
        
        if (!fs.existsSync(jsonPath)) {
            console.log('  ⚠️ 文件不存在，跳过');
            skippedCount++;
            continue;
        }
        
        const fixed = fixJsonFile(jsonPath);
        if (fixed) {
            console.log('  ✅ 修复成功');
            fixedCount++;
        } else {
            console.log('  ℹ️ 无需修复或修复失败');
            skippedCount++;
        }
    }
    
    console.log('\n===== 修复完成 =====');
    console.log(`✅ 成功修复: ${fixedCount} 个文件`);
    console.log(`ℹ️ 跳过: ${skippedCount} 个文件`);
    console.log(`❌ 错误: ${errorCount} 个文件`);
}

// 执行主函数
main();