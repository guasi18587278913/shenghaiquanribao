const fs = require('fs');
const path = require('path');

// July 1-5 分类问题修复
const dates = ['2025-07-01', '2025-07-02', '2025-07-03', '2025-07-04', '2025-07-05'];

// 获取星期几
function getDayOfWeek(dateStr) {
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const date = new Date(dateStr);
    return days[date.getDay()];
}

// 智能分类内容到不同板块
function classifyContent(content) {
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
    
    // 分割内容为段落
    const paragraphs = content.split(/\n\n+/).filter(p => p.trim().length > 10);
    
    // 关键词映射
    const classifiers = {
        '工具动态': ['cursor', 'claude', 'gpt', 'api', 'gemini', '工具', '插件', 'copilot', 'windsurf', 'v0'],
        '实战经验': ['项目', '开发', '代码', '实现', '搭建', '部署', '实战', '经验', '案例', '实践'],
        '热门问答': ['问题', '解决', '如何', '为什么', 'Q:', 'A:', '答案', '请问', '求助'],
        '实用资源': ['链接', '资源', '教程', '文档', 'github', '下载', '网站', 'url', 'http'],
        '价格情报站': ['价格', '费用', '免费', '付费', '$', '￥', '订阅', '会员', '折扣'],
        '风险提醒': ['风险', '注意', '警惕', '小心', '避免', '防止', '安全', '诈骗'],
        '行业情报': ['公司', '融资', '发布', '更新', '行业', '市场', '趋势', '报告']
    };
    
    // 已分类的段落索引
    const classifiedIndexes = new Set();
    
    // 第一轮：精确分类
    paragraphs.forEach((para, index) => {
        if (classifiedIndexes.has(index)) return;
        
        const lowerPara = para.toLowerCase();
        let bestMatch = null;
        let bestScore = 0;
        
        // 计算每个板块的匹配分数
        for (const [sectionName, keywords] of Object.entries(classifiers)) {
            let score = 0;
            for (const keyword of keywords) {
                if (lowerPara.includes(keyword.toLowerCase())) {
                    score += keyword.length > 5 ? 2 : 1; // 长关键词权重更高
                }
            }
            
            if (score > bestScore) {
                bestScore = score;
                bestMatch = sectionName;
            }
        }
        
        // 如果有明确匹配，分配到对应板块
        if (bestMatch && bestScore > 2) {
            sections[bestMatch].raw += para + '\n\n';
            classifiedIndexes.add(index);
        }
    });
    
    // 第二轮：将未分类的内容分配到合适板块
    let hotTopicCount = 0;
    paragraphs.forEach((para, index) => {
        if (classifiedIndexes.has(index)) return;
        
        // 前3个未分类的作为热点
        if (hotTopicCount < 3) {
            sections['今日热点 TOP 3'].raw += para + '\n\n';
            hotTopicCount++;
        } else {
            // 其余的放到行业情报
            sections['行业情报'].raw += para + '\n\n';
        }
    });
    
    // 生成parsed内容
    for (const [sectionName, sectionData] of Object.entries(sections)) {
        if (!sectionData.raw) continue;
        
        const sectionParagraphs = sectionData.raw.split(/\n\n+/).filter(p => p.trim());
        
        if (sectionName === '今日热点 TOP 3') {
            sectionParagraphs.slice(0, 3).forEach((para, idx) => {
                sections[sectionName].parsed.push({
                    title: `热点${idx + 1}`,
                    content: para.substring(0, 200),
                    source: null
                });
            });
        } else if (sectionName === '工具动态') {
            const items = sectionParagraphs.map(p => p.substring(0, 100));
            if (items.length > 0) {
                sections[sectionName].parsed.push({
                    type: 'topic',
                    title: '工具更新',
                    items: items.slice(0, 5),
                    source: null
                });
            }
        } else if (sectionName === '热门问答') {
            sectionParagraphs.slice(0, 3).forEach(para => {
                sections[sectionName].parsed.push({
                    question: para.split(/[。？!]/)[0] || '问题',
                    answer: para.substring(0, 200),
                    source: null
                });
            });
        } else {
            // 其他板块
            sectionParagraphs.slice(0, 3).forEach((para, idx) => {
                sections[sectionName].parsed.push({
                    title: `内容${idx + 1}`,
                    content: para.substring(0, 200),
                    source: null
                });
            });
        }
    }
    
    return sections;
}

// 处理每个日期
console.log('========================================');
console.log('🔧 修复7月1-5日内容分类问题');
console.log('========================================\n');

let successCount = 0;
let failCount = 0;

dates.forEach(dateStr => {
    console.log(`处理 ${dateStr}:`);
    
    const jsonPath = path.join(__dirname, '..', 'data', `${dateStr}.json`);
    
    // 检查文件是否存在
    if (!fs.existsSync(jsonPath)) {
        console.log(`  ❌ JSON文件不存在`);
        failCount++;
        return;
    }
    
    // 读取现有JSON
    let jsonData;
    try {
        const content = fs.readFileSync(jsonPath, 'utf8');
        jsonData = JSON.parse(content);
    } catch (e) {
        console.log(`  ❌ JSON解析错误: ${e.message}`);
        failCount++;
        return;
    }
    
    // 备份原文件
    const backupPath = jsonPath + '.backup-july-classification';
    if (!fs.existsSync(backupPath)) {
        fs.copyFileSync(jsonPath, backupPath);
    }
    
    // 收集所有现有内容
    let allContent = '';
    if (jsonData.sections) {
        for (const section of Object.values(jsonData.sections)) {
            if (section.raw) {
                allContent += section.raw + '\n\n';
            }
        }
    }
    
    if (!allContent.trim()) {
        // 尝试从description或其他字段获取内容
        if (jsonData.description) {
            allContent = jsonData.description;
        }
        if (jsonData.summary) {
            allContent += '\n\n' + jsonData.summary;
        }
    }
    
    if (!allContent.trim()) {
        console.log(`  ⚠️ 没有找到可分类的内容`);
        successCount++;
        return;
    }
    
    console.log(`  📝 找到内容: ${allContent.length} 字符`);
    
    // 重新分类内容
    const newSections = classifyContent(allContent);
    
    // 更新JSON
    jsonData.sections = newSections;
    if (!jsonData.dayOfWeek) {
        jsonData.dayOfWeek = getDayOfWeek(dateStr);
    }
    
    // 保存更新后的文件
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    
    // 统计结果
    let filledSections = 0;
    for (const section of Object.values(newSections)) {
        if (section.parsed && section.parsed.length > 0) {
            filledSections++;
        }
    }
    
    console.log(`  ✅ 重新分类完成，填充了 ${filledSections}/8 个板块`);
    successCount++;
});

console.log('\n========================================');
console.log('📊 处理结果统计');
console.log('========================================');
console.log(`✅ 成功: ${successCount} 个文件`);
console.log(`❌ 失败: ${failCount} 个文件`);
console.log('\n✨ 处理完成！');
console.log('💡 提示: 内容已重新分类到不同板块，请刷新网站查看效果');