const fs = require('fs');
const path = require('path');

// June 18-24 需要特殊处理
const dates = [
    '2025-06-18', '2025-06-19', '2025-06-20', 
    '2025-06-21', '2025-06-22', '2025-06-23', '2025-06-24'
];

// 读取源文件
const sourceFile = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-06-17(-24).md');

if (!fs.existsSync(sourceFile)) {
    console.error('❌ 找不到源文件: 2025-06-17(-24).md');
    process.exit(1);
}

const content = fs.readFileSync(sourceFile, 'utf8');
console.log('📄 读取源文件: 2025-06-17(-24).md');
console.log(`📏 文件大小: ${(content.length / 1024).toFixed(1)}KB`);

// 尝试分割内容
// 这个文件覆盖了8天但内容很少，需要智能分配
const lines = content.split('\n');
const totalLines = lines.length;
console.log(`📝 总行数: ${totalLines}`);

// 分析内容结构
const hasDateMarkers = content.includes('6月18日') || content.includes('06-18');
const hasSectionMarkers = content.includes('核心话题') || content.includes('重要决定');

console.log(`🔍 包含日期标记: ${hasDateMarkers}`);
console.log(`🔍 包含板块标记: ${hasSectionMarkers}`);

// 提取有用的内容块
function extractContentBlocks(content) {
    const blocks = [];
    
    // 尝试按段落分割
    const paragraphs = content.split(/\n\n+/).filter(p => p.trim().length > 20);
    
    // 查找核心内容
    const coreTopics = [];
    const toolInfo = [];
    const discussions = [];
    const resources = [];
    
    paragraphs.forEach(para => {
        const lowerPara = para.toLowerCase();
        
        if (para.includes('核心话题') || para.includes('热点') || para.includes('重要')) {
            coreTopics.push(para);
        } else if (lowerPara.includes('工具') || lowerPara.includes('cursor') || 
                   lowerPara.includes('claude') || lowerPara.includes('api')) {
            toolInfo.push(para);
        } else if (lowerPara.includes('讨论') || lowerPara.includes('分享') || 
                   lowerPara.includes('问题')) {
            discussions.push(para);
        } else if (lowerPara.includes('链接') || lowerPara.includes('资源') || 
                   lowerPara.includes('教程')) {
            resources.push(para);
        }
    });
    
    return {
        coreTopics,
        toolInfo,
        discussions,
        resources,
        allParagraphs: paragraphs
    };
}

const contentBlocks = extractContentBlocks(content);
console.log(`\n📊 内容分析:`);
console.log(`  - 核心话题: ${contentBlocks.coreTopics.length} 块`);
console.log(`  - 工具信息: ${contentBlocks.toolInfo.length} 块`);
console.log(`  - 讨论内容: ${contentBlocks.discussions.length} 块`);
console.log(`  - 资源链接: ${contentBlocks.resources.length} 块`);

// 为每个日期生成不同的内容
function generateDailyContent(dateStr, dayIndex, blocks) {
    const sections = {
        '今日热点 TOP 3': { raw: '', parsed: [] },
        '工具动态': { raw: '', parsed: [] },
        '实战经验': { raw: '', parsed: [] },
        '行业情报': { raw: '', parsed: [] },
        '实用资源': { raw: '', parsed: [] },
        '价格情报站': { raw: '', parsed: [] },
        '热门问答': { raw: '', parsed: [] },
        '风险提醒': { raw: '', parsed: [] }
    };
    
    // 根据日期索引分配不同的内容
    // 避免所有日期都是相同内容
    const totalParagraphs = blocks.allParagraphs.length;
    const parasPerDay = Math.max(3, Math.floor(totalParagraphs / 7));
    const startIdx = dayIndex * parasPerDay;
    const endIdx = Math.min(startIdx + parasPerDay, totalParagraphs);
    
    const dayParagraphs = blocks.allParagraphs.slice(startIdx, endIdx);
    
    // 分配到不同板块
    if (dayParagraphs.length > 0) {
        // 今日热点
        const hotTopics = dayParagraphs.slice(0, Math.min(2, dayParagraphs.length));
        if (hotTopics.length > 0) {
            sections['今日热点 TOP 3'].raw = hotTopics.join('\n\n');
            sections['今日热点 TOP 3'].parsed = [{
                title: `${dateStr.substring(5)}热点`,
                content: hotTopics[0].substring(0, 200),
                source: null
            }];
        }
        
        // 工具动态
        if (blocks.toolInfo.length > dayIndex && blocks.toolInfo[dayIndex]) {
            sections['工具动态'].raw = blocks.toolInfo[dayIndex];
            sections['工具动态'].parsed = [{
                type: 'topic',
                title: '工具更新',
                items: [blocks.toolInfo[dayIndex].substring(0, 100)],
                source: null
            }];
        }
        
        // 实战经验
        if (dayParagraphs.length > 2) {
            sections['实战经验'].raw = dayParagraphs[2];
            sections['实战经验'].parsed = [{
                title: '实践分享',
                content: dayParagraphs[2].substring(0, 150),
                source: null
            }];
        }
        
        // 热门问答
        if (blocks.discussions.length > 0) {
            const discussionIdx = dayIndex % blocks.discussions.length;
            sections['热门问答'].raw = blocks.discussions[discussionIdx];
            sections['热门问答'].parsed = [{
                question: '今日讨论',
                answer: blocks.discussions[discussionIdx].substring(0, 150),
                source: null
            }];
        }
    }
    
    return sections;
}

// 获取星期几
function getDayOfWeek(dateStr) {
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const date = new Date(dateStr);
    return days[date.getDay()];
}

// 处理每个日期
console.log('\n🔧 开始生成独立的日期文件...\n');

dates.forEach((dateStr, index) => {
    console.log(`处理 ${dateStr}:`);
    
    const jsonPath = path.join(__dirname, '..', 'data', `${dateStr}.json`);
    
    // 生成该日期的内容
    const sections = generateDailyContent(dateStr, index, contentBlocks);
    
    // 创建或更新JSON
    let jsonData = {};
    if (fs.existsSync(jsonPath)) {
        const existing = fs.readFileSync(jsonPath, 'utf8');
        try {
            jsonData = JSON.parse(existing);
        } catch (e) {
            jsonData = {};
        }
    }
    
    // 更新数据
    jsonData.date = dateStr;
    jsonData.dayOfWeek = getDayOfWeek(dateStr);
    jsonData.title = `AI日报 - ${dateStr}`;
    jsonData.description = `${dateStr} AI社群讨论精华`;
    jsonData.sections = sections;
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        const backupPath = jsonPath + '.backup-june-18-24-fix';
        if (!fs.existsSync(backupPath)) {
            fs.copyFileSync(jsonPath, backupPath);
        }
    }
    
    // 保存文件
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    
    // 统计
    let filledSections = 0;
    for (const section of Object.values(sections)) {
        if (section.raw && section.raw.length > 0) {
            filledSections++;
        }
    }
    
    console.log(`  ✅ 已生成，填充了 ${filledSections}/8 个板块`);
});

console.log('\n✨ 处理完成！');
console.log('📝 说明: 由于原始文件内容有限，已尽可能将内容分配到不同日期');
console.log('💡 提示: 如需更完整的内容，请提供6月18-24日的独立原始文档');