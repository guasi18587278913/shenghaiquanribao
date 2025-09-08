#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// 6月份需要处理的日期和对应的文件映射
const juneDatesMapping = {
    '2025-06-01': '2025-06-01.md',
    '2025-06-02': '2025-06-02.md',
    '2025-06-03': '2025-06-03.md',
    '2025-06-04': '2025-06-04.md',
    '2025-06-05': '2025-06-05.md',
    '2025-06-06': '2025-06-06.md',
    '2025-06-07': '2025-06-07.md',
    '2025-06-08': '2025-06-08.md',
    '2025-06-09': '2025-06-09.md',
    '2025-06-10': '2025-06-10.md',
    '2025-06-11': '2025-06-11.md',
    '2025-06-12': '2025-06-12.md',
    '2025-06-13': '2025-06-13.md',
    '2025-06-14': '2025-06-14+15.md',  // 合并报告
    '2025-06-15': '2025-06-14+15.md',  // 链接到6月14日
    '2025-06-16': '2025-06-16.md',
    '2025-06-17': '2025-06-17(-24).md', // 合并报告
    '2025-06-18': '2025-06-17(-24).md', // 链接
    '2025-06-19': '2025-06-17(-24).md', // 链接
    '2025-06-20': '2025-06-17(-24).md', // 链接
    '2025-06-21': '2025-06-17(-24).md', // 链接
    '2025-06-22': '2025-06-17(-24).md', // 链接
    '2025-06-23': '2025-06-17(-24).md', // 链接
    '2025-06-24': '2025-06-17(-24).md', // 链接
    '2025-06-25': '2025-06-25.md',
    '2025-06-26': '2025-06-26.md',
    '2025-06-27': '2025-06-27(-29).md', // 合并报告
    '2025-06-28': '2025-06-27(-29).md', // 链接
    '2025-06-29': '2025-06-27(-29).md', // 链接
    '2025-06-30': '2025-06-30(+7.1).md' // 合并报告(包含7月1日)
};

// 处理单个日期的数据
function processDate(dateStr, mdFileName) {
    console.log(`处理 ${dateStr}...`);
    
    const mdPath = path.join(__dirname, '../历史日报整理/原始文档', mdFileName);
    
    if (!fs.existsSync(mdPath)) {
        console.log(`  ⚠️ 找不到 ${mdFileName}`);
        return false;
    }
    
    const mdContent = fs.readFileSync(mdPath, 'utf8');
    
    // 判断是否为合并报告的链接日期
    const linkedDates = {
        '2025-06-15': { main: '2025-06-14', range: '2025-06-14 至 2025-06-15' },
        '2025-06-18': { main: '2025-06-17', range: '2025-06-17 至 2025-06-24' },
        '2025-06-19': { main: '2025-06-17', range: '2025-06-17 至 2025-06-24' },
        '2025-06-20': { main: '2025-06-17', range: '2025-06-17 至 2025-06-24' },
        '2025-06-21': { main: '2025-06-17', range: '2025-06-17 至 2025-06-24' },
        '2025-06-22': { main: '2025-06-17', range: '2025-06-17 至 2025-06-24' },
        '2025-06-23': { main: '2025-06-17', range: '2025-06-17 至 2025-06-24' },
        '2025-06-24': { main: '2025-06-17', range: '2025-06-17 至 2025-06-24' },
        '2025-06-28': { main: '2025-06-27', range: '2025-06-27 至 2025-06-29' },
        '2025-06-29': { main: '2025-06-27', range: '2025-06-27 至 2025-06-29' }
    };
    
    let jsonData;
    
    if (linkedDates[dateStr]) {
        // 创建链接文件
        const linkInfo = linkedDates[dateStr];
        jsonData = {
            date: dateStr,
            dayOfWeek: getDayOfWeek(dateStr),
            title: `AI日报 - ${dateStr}`,
            description: `详见${linkInfo.main.substring(5)}综合报告`,
            linkedContent: linkInfo.main,
            dateRange: linkInfo.range,
            sections: {}
        };
        console.log(`  创建链接文件，指向 ${linkInfo.main}`);
    } else {
        // 创建完整内容文件
        jsonData = {
            date: dateStr,
            dayOfWeek: getDayOfWeek(dateStr),
            title: `AI日报 - ${dateStr}`,
            description: extractSummary(mdContent),
            sections: extractSections(mdContent)
        };
        
        // 如果是合并报告的主文件，添加dateRange
        if (dateStr === '2025-06-14') {
            jsonData.dateRange = '2025-06-14 至 2025-06-15';
        } else if (dateStr === '2025-06-17') {
            jsonData.dateRange = '2025-06-17 至 2025-06-24';
        } else if (dateStr === '2025-06-27') {
            jsonData.dateRange = '2025-06-27 至 2025-06-29';
        } else if (dateStr === '2025-06-30') {
            jsonData.dateRange = '2025-06-30 至 2025-07-01';
        }
    }
    
    // 保存JSON文件
    const jsonPath = path.join(__dirname, '../data', `${dateStr}.json`);
    
    // 备份现有文件
    if (fs.existsSync(jsonPath)) {
        const backupPath = jsonPath + '.backup-june-fix';
        fs.copyFileSync(jsonPath, backupPath);
    }
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2));
    console.log(`  ✅ 已生成 ${dateStr}.json`);
    
    return true;
}

// 获取星期几
function getDayOfWeek(dateStr) {
    const date = new Date(dateStr);
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    return days[date.getDay()];
}

// 提取摘要
function extractSummary(content) {
    // 尝试从highlights或第一段提取
    const highlightsMatch = content.match(/highlights:\s*\n((?:\s*-\s*.+\n?)+)/);
    if (highlightsMatch) {
        const highlights = highlightsMatch[1]
            .split('\n')
            .filter(line => line.trim())
            .map(line => line.replace(/^\s*-\s*"?(.+?)"?$/, '$1'))
            .slice(0, 3)
            .join('、');
        return highlights;
    }
    
    // 尝试从要点提取
    const summaryMatch = content.match(/summary:\s*"?(.+?)"?\n/);
    if (summaryMatch) {
        return summaryMatch[1];
    }
    
    // 默认描述
    return 'AI行业最新动态与实战经验分享';
}

// 提取各个板块
function extractSections(content) {
    const sections = {};
    
    // 定义板块映射
    const sectionMappings = [
        { key: '今日热点 TOP 3', patterns: [/今日热点.*?TOP.*?3/i, /🔥.*?热门话题/i, /热点话题/i] },
        { key: '工具动态', patterns: [/🛠️?\s*工具[动情]态/i, /工具.*?新闻/i] },
        { key: '实战经验', patterns: [/💡\s*实战[经干]货/i, /实践经验/i] },
        { key: '行业情报', patterns: [/📊\s*行业[动情]态/i, /行业新闻/i] },
        { key: '实用资源', patterns: [/🎯\s*实用资源/i, /💎\s*实用资源/i, /资源推荐/i] },
        { key: '价格情报站', patterns: [/💰\s*价格情报/i, /价格信息/i] },
        { key: '热门问答', patterns: [/❓\s*热门问答/i, /💬\s*问答精选/i, /Q&A/i] },
        { key: '风险提醒', patterns: [/🚨\s*风险提醒/i, /⚠️\s*风险/i] }
    ];
    
    for (const { key, patterns } of sectionMappings) {
        for (const pattern of patterns) {
            const match = content.match(new RegExp(pattern.source + '\\s*\\n+([\\s\\S]*?)(?=\\n(?:#{1,3}|🔥|🛠|💡|📊|🎯|💰|❓|🚨|$))', 'i'));
            if (match) {
                const rawContent = match[1].trim();
                sections[key] = {
                    raw: rawContent,
                    parsed: parseSection(key, rawContent)
                };
                break;
            }
        }
        
        // 如果没找到，创建空板块
        if (!sections[key]) {
            sections[key] = {
                raw: '',
                parsed: []
            };
        }
    }
    
    return sections;
}

// 解析板块内容
function parseSection(sectionName, rawContent) {
    if (!rawContent) return [];
    
    switch(sectionName) {
        case '今日热点 TOP 3':
            return parseHotTopics(rawContent);
        case '工具动态':
            return parseToolNews(rawContent);
        case '实战经验':
            return parsePractice(rawContent);
        case '行业情报':
            return parseIndustry(rawContent);
        case '实用资源':
            return parseResources(rawContent);
        case '热门问答':
            return parseQA(rawContent);
        case '风险提醒':
            return parseRiskWarning(rawContent);
        default:
            return [];
    }
}

// 解析热点话题
function parseHotTopics(content) {
    const topics = [];
    const paragraphs = content.split(/\n\n+/);
    
    for (const paragraph of paragraphs) {
        if (!paragraph.trim()) continue;
        
        const lines = paragraph.split('\n');
        const firstLine = lines[0].trim();
        
        if (!firstLine || firstLine.length < 5) continue;
        
        if (firstLine.includes('：') || firstLine.includes(':') || firstLine.startsWith('**')) {
            const title = firstLine.replace(/^\*\*/, '').replace(/\*\*$/, '').replace(/[:：]$/, '').trim();
            const content = lines.slice(1).join('\n').trim();
            
            if (title && content) {
                topics.push({
                    title: title,
                    content: content,
                    source: null
                });
            }
        } else {
            topics.push({
                title: firstLine.substring(0, 50) + (firstLine.length > 50 ? '...' : ''),
                content: paragraph,
                source: null
            });
        }
    }
    
    return topics.slice(0, 3);
}

// 解析工具动态
function parseToolNews(content) {
    const items = [];
    const sections = content.split(/\n\n+/);
    
    sections.forEach(section => {
        const lines = section.trim().split('\n');
        if (lines.length === 0) return;
        
        items.push({
            type: 'topic',
            title: lines[0].trim(),
            items: lines.slice(1).map(line => ({
                type: 'list',
                prefix: '-',
                text: line.trim(),
                source: null
            })).filter(item => item.text),
            source: null
        });
    });
    
    return items;
}

// 解析实战经验
function parsePractice(content) {
    return parseToolNews(content);
}

// 解析行业情报
function parseIndustry(content) {
    const result = {
        companies: [],
        products: [],
        revenue: []
    };
    
    const sections = content.split(/\n\n+/);
    
    sections.forEach(section => {
        const lines = section.trim().split('\n');
        if (lines.length === 0) return;
        
        const firstLine = lines[0];
        const restContent = lines.slice(1).join('\n').trim();
        
        result.products.push({
            type: 'product',
            name: firstLine,
            description: restContent || firstLine,
            source: null
        });
    });
    
    return result;
}

// 解析实用资源
function parseResources(content) {
    return [{
        type: 'section',
        title: '资源推荐',
        items: [{
            type: 'resource',
            title: '资源列表',
            description: content,
            source: null
        }]
    }];
}

// 解析问答
function parseQA(content) {
    const qas = [];
    const qaPattern = /(?:Q\d*[:：]|问题[:：]|问[:：])\s*(.+?)[\n\s]+(?:A[:：]|答[:：]|回答[:：])?\s*([\s\S]+?)(?=\n(?:Q\d*[:：]|问题[:：]|问[:：])|$)/gi;
    
    let match;
    while ((match = qaPattern.exec(content)) !== null) {
        qas.push({
            type: 'qa',
            question: match[1].trim(),
            answer: match[2].trim(),
            source: null
        });
    }
    
    if (qas.length === 0) {
        const sections = content.split(/\n\n+/);
        sections.forEach(section => {
            const lines = section.split('\n');
            if (lines.length >= 2) {
                qas.push({
                    type: 'qa',
                    question: lines[0].trim(),
                    answer: lines.slice(1).join('\n').trim(),
                    source: null
                });
            }
        });
    }
    
    return qas;
}

// 解析风险提醒
function parseRiskWarning(content) {
    const warnings = [];
    const sections = content.split(/\n\n+/);
    
    sections.forEach(section => {
        if (!section.trim()) return;
        
        warnings.push({
            type: 'risk',
            title: '风险提醒',
            content: section.trim(),
            source: null
        });
    });
    
    return warnings;
}

// 主函数
function main() {
    console.log('开始修复6月份数据...\n');
    
    let successCount = 0;
    let failCount = 0;
    
    for (const [date, mdFile] of Object.entries(juneDatesMapping)) {
        if (processDate(date, mdFile)) {
            successCount++;
        } else {
            failCount++;
        }
    }
    
    console.log(`\n处理完成！`);
    console.log(`成功: ${successCount} 个文件`);
    console.log(`失败: ${failCount} 个文件`);
    
    if (failCount > 0) {
        console.log('\n失败的日期需要手动处理或检查原始文档是否存在。');
    }
}

// 运行
main();