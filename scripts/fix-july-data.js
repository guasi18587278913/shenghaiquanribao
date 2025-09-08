#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// 7月份需要处理的日期列表
const julyDates = [
    '2025-07-01', '2025-07-02', '2025-07-03', '2025-07-04', 
    '2025-07-05', '2025-07-07', '2025-07-08', '2025-07-09', 
    '2025-07-10', '2025-07-11', '2025-07-14', '2025-07-15', 
    '2025-07-16', '2025-07-17', '2025-07-18', '2025-07-23', 
    '2025-07-24'
];

// 处理单个日期的数据
function processDate(dateStr) {
    console.log(`处理 ${dateStr}...`);
    
    // 查找对应的原始Markdown文件
    const possibleFiles = [
        `${dateStr}.md`,
        `${dateStr}(+7.6).md`,
        `${dateStr}(-7.13).md`,
        `${dateStr}(-7.20).md`,
        `${dateStr}to${dateStr.substring(8, 10) + 1}.md`
    ];
    
    let mdPath = null;
    for (const fileName of possibleFiles) {
        const fullPath = path.join(__dirname, '../历史日报整理/原始文档', fileName);
        if (fs.existsSync(fullPath)) {
            mdPath = fullPath;
            break;
        }
    }
    
    // 如果没有找到原始文档，尝试daily目录
    if (!mdPath) {
        const dailyPath = path.join(__dirname, '../daily', `${dateStr}.md`);
        if (fs.existsSync(dailyPath)) {
            mdPath = dailyPath;
        }
    }
    
    if (!mdPath) {
        console.log(`  ⚠️ 找不到 ${dateStr} 的Markdown文件`);
        return false;
    }
    
    console.log(`  找到文件: ${path.basename(mdPath)}`);
    
    // 读取Markdown内容
    const mdContent = fs.readFileSync(mdPath, 'utf8');
    
    // 创建JSON数据结构
    const jsonData = {
        date: dateStr,
        dayOfWeek: getDayOfWeek(dateStr),
        title: `AI日报 - ${dateStr}`,
        description: extractSummary(mdContent),
        sections: extractSections(mdContent)
    };
    
    // 保存JSON文件
    const jsonPath = path.join(__dirname, '../data', `${dateStr}.json`);
    
    // 备份现有文件
    if (fs.existsSync(jsonPath)) {
        const backupPath = jsonPath + '.backup-july-fix';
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
    
    // 如果没有highlights，返回默认描述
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
    
    // 尝试按段落分割
    const paragraphs = content.split(/\n\n+/);
    
    for (const paragraph of paragraphs) {
        if (!paragraph.trim()) continue;
        
        const lines = paragraph.split('\n');
        const firstLine = lines[0].trim();
        
        // 跳过纯标点或空行
        if (!firstLine || firstLine.length < 5) continue;
        
        // 检查是否是话题标题（通常包含冒号或加粗）
        if (firstLine.includes('：') || firstLine.includes(':') || firstLine.startsWith('**')) {
            const title = firstLine.replace(/^\*\*/, '').replace(/\*\*$/, '').trim();
            const content = lines.slice(1).join('\n').trim();
            
            if (title && content) {
                topics.push({
                    title: title,
                    content: content,
                    source: null
                });
            }
        } else {
            // 如果没有明确的标题，将整段作为一个话题
            topics.push({
                title: firstLine.substring(0, 50) + (firstLine.length > 50 ? '...' : ''),
                content: paragraph,
                source: null
            });
        }
    }
    
    return topics.slice(0, 3); // 只取前3个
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
    
    // 如果没有匹配到标准格式，尝试其他格式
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
    console.log('开始修复7月份数据...\n');
    
    let successCount = 0;
    let failCount = 0;
    
    for (const date of julyDates) {
        if (processDate(date)) {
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