const fs = require('fs');
const path = require('path');
const IntelligentContentParser = require('./intelligent-content-parser');

// 6月份所有日期
const juneDates = [
    '2025-06-01', '2025-06-02', '2025-06-03', '2025-06-04', '2025-06-05',
    '2025-06-06', '2025-06-07', '2025-06-08', '2025-06-09', '2025-06-10',
    '2025-06-11', '2025-06-12', '2025-06-13', '2025-06-14', '2025-06-15',
    '2025-06-16', '2025-06-17', '2025-06-18', '2025-06-19', '2025-06-20',
    '2025-06-21', '2025-06-22', '2025-06-23', '2025-06-24', '2025-06-25',
    '2025-06-26', '2025-06-27', '2025-06-28', '2025-06-29', '2025-06-30'
];

// 查找对应的Markdown文件
function findMarkdownFile(dateStr) {
    const mdDir = path.join(__dirname, '..', '历史日报整理', '原始文档');
    
    // 可能的文件名格式
    const possibleNames = [
        `${dateStr}.md`,
        `${dateStr.replace('2025-', '2025-')}.md`,
        // 处理日期范围格式
        `${dateStr}*.md`
    ];
    
    // 如果目录不存在，返回null
    if (!fs.existsSync(mdDir)) {
        return null;
    }
    
    const files = fs.readdirSync(mdDir);
    
    // 查找匹配的文件
    for (const file of files) {
        if (file.includes(dateStr.replace('2025-', ''))) {
            return path.join(mdDir, file);
        }
    }
    
    return null;
}

// 从Markdown提取内容
function extractContentFromMarkdown(mdPath) {
    try {
        const content = fs.readFileSync(mdPath, 'utf8');
        
        // 移除标题行
        const lines = content.split('\n');
        const contentLines = lines.filter(line => 
            !line.startsWith('#') && 
            !line.includes('AI日报')
        );
        
        return contentLines.join('\n').trim();
    } catch (error) {
        console.error(`  ❌ 读取Markdown文件失败: ${error.message}`);
        return null;
    }
}

// 处理单个日期
function processDate(dateStr) {
    const jsonPath = path.join(__dirname, '..', 'data', `${dateStr}.json`);
    
    // 读取现有JSON文件
    if (!fs.existsSync(jsonPath)) {
        console.log(`  ⚠️ JSON文件不存在: ${dateStr}`);
        return false;
    }
    
    try {
        const jsonContent = fs.readFileSync(jsonPath, 'utf8');
        const data = JSON.parse(jsonContent);
        
        // 查找对应的Markdown文件
        const mdPath = findMarkdownFile(dateStr);
        let contentToProcess = null;
        
        if (mdPath && fs.existsSync(mdPath)) {
            console.log(`  📄 找到Markdown文件: ${path.basename(mdPath)}`);
            contentToProcess = extractContentFromMarkdown(mdPath);
        } else {
            // 如果没有找到Markdown，尝试从现有JSON提取内容
            console.log(`  📋 使用现有JSON内容`);
            
            // 合并所有板块的raw内容
            const allContent = [];
            if (data.sections) {
                for (const section of Object.values(data.sections)) {
                    if (section.raw && section.raw.trim()) {
                        allContent.push(section.raw);
                    }
                }
            }
            
            // 如果有description，也加入
            if (data.description) {
                allContent.unshift(data.description);
            }
            
            contentToProcess = allContent.join('\n\n');
        }
        
        if (!contentToProcess || contentToProcess.trim() === '') {
            console.log(`  ⚠️ 没有找到可处理的内容`);
            return false;
        }
        
        // 使用智能解析器处理内容
        console.log(`  🤖 使用智能解析器处理内容...`);
        const newSections = IntelligentContentParser.parse(contentToProcess);
        
        // 更新数据
        data.sections = newSections;
        
        // 更新描述
        if (!data.description || data.description.length < 100) {
            data.description = contentToProcess.substring(0, 200) + '...';
        }
        
        // 备份原文件
        const backupPath = jsonPath + '.backup-ai-parse';
        if (!fs.existsSync(backupPath)) {
            fs.copyFileSync(jsonPath, backupPath);
        }
        
        // 保存更新后的文件
        fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), 'utf8');
        
        // 统计解析结果
        let filledSections = 0;
        for (const [name, section] of Object.entries(newSections)) {
            if (section.parsed && section.parsed.length > 0) {
                filledSections++;
            }
        }
        
        console.log(`  ✅ 处理成功，填充了 ${filledSections}/8 个板块`);
        return true;
        
    } catch (error) {
        console.error(`  ❌ 处理失败: ${error.message}`);
        return false;
    }
}

// 主函数
function main() {
    console.log('===========================================');
    console.log('🤖 智能内容解析器 - 6月份数据重处理');
    console.log('===========================================\n');
    
    let successCount = 0;
    let failCount = 0;
    let skipCount = 0;
    
    for (const dateStr of juneDates) {
        console.log(`\n处理 ${dateStr}:`);
        
        const result = processDate(dateStr);
        if (result === true) {
            successCount++;
        } else if (result === false) {
            failCount++;
        } else {
            skipCount++;
        }
    }
    
    console.log('\n===========================================');
    console.log('📊 处理结果统计：');
    console.log(`✅ 成功: ${successCount} 个文件`);
    console.log(`❌ 失败: ${failCount} 个文件`);
    console.log(`⏭️ 跳过: ${skipCount} 个文件`);
    console.log('===========================================');
    
    if (successCount > 0) {
        console.log('\n💡 提示: 请刷新网站查看更新后的内容显示效果');
        console.log('   访问: http://localhost:3001');
    }
}

// 执行主函数
main();