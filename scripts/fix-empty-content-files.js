const fs = require('fs');
const path = require('path');
const IntelligentContentParser = require('./intelligent-content-parser');

// 空内容文件列表（从分析报告中获取）
const emptyContentDates = [
    // 6月份
    '2025-06-15', '2025-06-18', '2025-06-19', '2025-06-20', 
    '2025-06-21', '2025-06-22', '2025-06-23', '2025-06-24', 
    '2025-06-28', '2025-06-29',
    // 7月份
    '2025-07-01', '2025-07-02', '2025-07-03', '2025-07-04', 
    '2025-07-05',
    // 8月份
    '2025-08-02', '2025-08-03'
];

// 日期范围映射（用于查找对应的Markdown文件）
const dateRangeMappings = {
    '2025-06-15': '2025-06-14+15.md',
    '2025-06-18': '2025-06-17(-24).md',
    '2025-06-19': '2025-06-17(-24).md',
    '2025-06-20': '2025-06-17(-24).md',
    '2025-06-21': '2025-06-17(-24).md',
    '2025-06-22': '2025-06-17(-24).md',
    '2025-06-23': '2025-06-17(-24).md',
    '2025-06-24': '2025-06-17(-24).md',
    '2025-06-28': '2025-06-27(-29).md',
    '2025-06-29': '2025-06-27(-29).md',
    '2025-07-01': '2025-06-30(+7.1).md',
    '2025-07-02': '2025-07-02.md',
    '2025-07-03': '2025-07-03.md',
    '2025-07-04': '2025-07-04.md',
    '2025-07-05': '2025-07-05(+7.6).md',
    '2025-08-02': '2025-08-01(-03).md',
    '2025-08-03': '2025-08-01(-03).md'
};

// 查找对应的Markdown文件
function findMarkdownFile(dateStr) {
    const mdDir = path.join(__dirname, '..', '历史日报整理', '原始文档');
    
    // 检查是否有映射的范围文件
    if (dateRangeMappings[dateStr]) {
        const mappedFile = path.join(mdDir, dateRangeMappings[dateStr]);
        if (fs.existsSync(mappedFile)) {
            return mappedFile;
        }
    }
    
    // 尝试直接查找对应日期的文件
    const directFile = path.join(mdDir, `${dateStr}.md`);
    if (fs.existsSync(directFile)) {
        return directFile;
    }
    
    // 尝试查找包含该日期的文件
    if (fs.existsSync(mdDir)) {
        const files = fs.readdirSync(mdDir);
        const dateNumber = dateStr.replace('2025-', '');
        
        for (const file of files) {
            if (file.includes(dateNumber)) {
                return path.join(mdDir, file);
            }
        }
    }
    
    return null;
}

// 从日期范围文件中提取特定日期的内容
function extractContentForDate(mdContent, targetDate, mdFileName) {
    // 如果文件包含日期范围，尝试分割内容
    const lines = mdContent.split('\n');
    const dateStr = targetDate.replace('2025-', '');
    
    // 查找包含目标日期的部分
    let startIndex = -1;
    let endIndex = lines.length;
    
    // 尝试查找日期标记（如 ## 6月18日，## 06-18 等）
    const possibleMarkers = [
        `## ${dateStr}`,
        `## ${targetDate}`,
        `### ${dateStr}`,
        `### ${targetDate}`,
        `# ${dateStr}`,
        `# ${targetDate}`,
        dateStr,
        targetDate
    ];
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        for (const marker of possibleMarkers) {
            if (line.includes(marker)) {
                startIndex = i;
                break;
            }
        }
        if (startIndex !== -1) break;
    }
    
    // 如果找到了开始位置，查找下一个日期标记作为结束位置
    if (startIndex !== -1) {
        for (let i = startIndex + 1; i < lines.length; i++) {
            const line = lines[i];
            // 检查是否是新的日期开始
            if (line.match(/^#{1,3}\s+\d{2}-\d{2}/) || 
                line.match(/^#{1,3}\s+\d{4}-\d{2}-\d{2}/) ||
                line.match(/^#{1,3}\s+\d+月\d+日/)) {
                endIndex = i;
                break;
            }
        }
        
        // 提取该日期的内容
        const dateContent = lines.slice(startIndex, endIndex).join('\n');
        if (dateContent.trim().length > 100) {
            return dateContent;
        }
    }
    
    // 如果无法精确分割，返回整个内容（让智能解析器处理）
    console.log(`  ⚠️ 无法精确提取 ${targetDate} 的内容，使用完整文件`);
    return mdContent;
}

// 处理单个空内容文件
function processEmptyFile(dateStr) {
    const jsonPath = path.join(__dirname, '..', 'data', `${dateStr}.json`);
    
    console.log(`\n处理 ${dateStr}:`);
    
    // 读取现有JSON文件
    if (!fs.existsSync(jsonPath)) {
        console.log(`  ❌ JSON文件不存在`);
        return { status: 'missing', date: dateStr };
    }
    
    try {
        const jsonContent = fs.readFileSync(jsonPath, 'utf8');
        const data = JSON.parse(jsonContent);
        
        // 检查是否真的是空内容
        let isEmpty = true;
        if (data.sections) {
            for (const section of Object.values(data.sections)) {
                if (section.parsed && section.parsed.length > 0) {
                    isEmpty = false;
                    break;
                }
            }
        }
        
        if (!isEmpty) {
            console.log(`  ℹ️ 文件已有内容，跳过`);
            return { status: 'skipped', date: dateStr };
        }
        
        // 查找对应的Markdown文件
        const mdPath = findMarkdownFile(dateStr);
        
        if (!mdPath) {
            console.log(`  ⚠️ 找不到对应的Markdown文件`);
            
            // 如果是链接内容，确保链接正确
            if (data.linkedContent) {
                console.log(`  ℹ️ 这是链接内容，指向: ${data.linkedContent}`);
                return { status: 'linked', date: dateStr, linkedTo: data.linkedContent };
            }
            
            return { status: 'no-source', date: dateStr };
        }
        
        console.log(`  📄 找到Markdown文件: ${path.basename(mdPath)}`);
        
        // 读取Markdown内容
        const mdContent = fs.readFileSync(mdPath, 'utf8');
        
        // 如果是日期范围文件，尝试提取特定日期的内容
        let contentToProcess = mdContent;
        if (dateRangeMappings[dateStr]) {
            contentToProcess = extractContentForDate(mdContent, dateStr, path.basename(mdPath));
        }
        
        // 清理内容（移除标题等）
        const cleanedContent = contentToProcess
            .split('\n')
            .filter(line => !line.startsWith('# AI日报'))
            .join('\n')
            .trim();
        
        if (!cleanedContent || cleanedContent.length < 50) {
            console.log(`  ⚠️ Markdown内容过少，跳过`);
            return { status: 'insufficient-content', date: dateStr };
        }
        
        // 使用智能解析器处理内容
        console.log(`  🤖 使用智能解析器处理内容...`);
        const newSections = IntelligentContentParser.parse(cleanedContent);
        
        // 更新JSON数据
        data.sections = newSections;
        
        // 更新描述
        if (!data.description || data.description.length < 50) {
            data.description = cleanedContent.substring(0, 200) + '...';
        }
        
        // 更新日期相关信息
        if (data.linkedContent) {
            delete data.linkedContent; // 移除链接标记，因为现在有实际内容了
        }
        
        // 备份原文件
        const backupPath = jsonPath + '.backup-empty-fix';
        if (!fs.existsSync(backupPath)) {
            fs.copyFileSync(jsonPath, backupPath);
        }
        
        // 保存更新后的文件
        fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), 'utf8');
        
        // 统计填充的板块数
        let filledSections = 0;
        for (const section of Object.values(newSections)) {
            if (section.parsed && section.parsed.length > 0) {
                filledSections++;
            }
        }
        
        console.log(`  ✅ 成功修复，填充了 ${filledSections}/8 个板块`);
        return { status: 'fixed', date: dateStr, filledSections };
        
    } catch (error) {
        console.error(`  ❌ 处理失败: ${error.message}`);
        return { status: 'error', date: dateStr, error: error.message };
    }
}

// 处理缺失的JSON文件（7月26-27）
function createMissingJsonFiles() {
    const missingDates = ['2025-07-26', '2025-07-27'];
    const results = [];
    
    console.log('\n========================================');
    console.log('处理缺失的JSON文件');
    console.log('========================================');
    
    for (const dateStr of missingDates) {
        console.log(`\n创建 ${dateStr}.json:`);
        
        const jsonPath = path.join(__dirname, '..', 'data', `${dateStr}.json`);
        
        // 如果文件已存在，跳过
        if (fs.existsSync(jsonPath)) {
            console.log(`  ℹ️ 文件已存在，跳过`);
            results.push({ status: 'exists', date: dateStr });
            continue;
        }
        
        // 查找对应的Markdown文件
        // 7月26-27可能在 2025-07-25(-27).md 中
        const mdDir = path.join(__dirname, '..', '历史日报整理', '原始文档');
        const rangeFile = path.join(mdDir, '2025-07-25(-27).md');
        
        let mdContent = null;
        if (fs.existsSync(rangeFile)) {
            console.log(`  📄 找到范围文件: 2025-07-25(-27).md`);
            mdContent = fs.readFileSync(rangeFile, 'utf8');
            mdContent = extractContentForDate(mdContent, dateStr, '2025-07-25(-27).md');
        }
        
        if (!mdContent) {
            console.log(`  ⚠️ 找不到Markdown内容`);
            results.push({ status: 'no-source', date: dateStr });
            continue;
        }
        
        // 使用智能解析器处理内容
        console.log(`  🤖 使用智能解析器生成JSON...`);
        const sections = IntelligentContentParser.parse(mdContent);
        
        // 创建JSON数据结构
        const jsonData = {
            date: dateStr,
            dayOfWeek: dateStr === '2025-07-26' ? '周六' : '周日',
            title: `AI日报 - ${dateStr}`,
            description: mdContent.substring(0, 200) + '...',
            sections: sections
        };
        
        // 保存JSON文件
        fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
        
        console.log(`  ✅ 成功创建JSON文件`);
        results.push({ status: 'created', date: dateStr });
    }
    
    return results;
}

// 主函数
function main() {
    console.log('========================================');
    console.log('🔧 修复空内容文件');
    console.log('========================================');
    console.log(`\n待处理文件数: ${emptyContentDates.length}`);
    
    const results = {
        fixed: [],
        skipped: [],
        linked: [],
        noSource: [],
        error: [],
        missing: []
    };
    
    // 处理空内容文件
    for (const dateStr of emptyContentDates) {
        const result = processEmptyFile(dateStr);
        
        switch (result.status) {
            case 'fixed':
                results.fixed.push(result);
                break;
            case 'skipped':
                results.skipped.push(result);
                break;
            case 'linked':
                results.linked.push(result);
                break;
            case 'no-source':
            case 'insufficient-content':
                results.noSource.push(result);
                break;
            case 'error':
                results.error.push(result);
                break;
            case 'missing':
                results.missing.push(result);
                break;
        }
    }
    
    // 处理缺失的JSON文件
    const missingResults = createMissingJsonFiles();
    
    // 输出统计结果
    console.log('\n========================================');
    console.log('📊 处理结果统计');
    console.log('========================================');
    console.log(`✅ 成功修复: ${results.fixed.length} 个文件`);
    console.log(`ℹ️ 已有内容(跳过): ${results.skipped.length} 个文件`);
    console.log(`🔗 链接内容: ${results.linked.length} 个文件`);
    console.log(`⚠️ 无源文件: ${results.noSource.length} 个文件`);
    console.log(`❌ 处理错误: ${results.error.length} 个文件`);
    console.log(`➕ 创建的新文件: ${missingResults.filter(r => r.status === 'created').length} 个`);
    
    // 详细输出问题文件
    if (results.noSource.length > 0) {
        console.log('\n⚠️ 无法找到源文件的日期:');
        results.noSource.forEach(r => console.log(`  - ${r.date}`));
    }
    
    if (results.error.length > 0) {
        console.log('\n❌ 处理失败的日期:');
        results.error.forEach(r => console.log(`  - ${r.date}: ${r.error}`));
    }
    
    if (results.linked.length > 0) {
        console.log('\n🔗 链接内容的日期:');
        results.linked.forEach(r => console.log(`  - ${r.date} → ${r.linkedTo}`));
    }
    
    console.log('\n✨ 处理完成！');
    console.log('💡 提示: 请运行 npm run dev 查看修复后的效果');
}

// 执行主函数
main();