#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// 处理6月30日和7月1日的合并报告
function processJuly1st() {
    console.log('处理7月1日数据（从6月30日合并报告中提取）...');
    
    // 读取合并的Markdown文件
    const mdPath = path.join(__dirname, '../历史日报整理/原始文档/2025-06-30(+7.1).md');
    
    if (!fs.existsSync(mdPath)) {
        console.log('❌ 找不到 2025-06-30(+7.1).md 文件');
        return;
    }
    
    const mdContent = fs.readFileSync(mdPath, 'utf8');
    console.log('✅ 找到合并报告文件');
    
    // 创建6月30日的数据（主数据）
    const june30Data = {
        date: "2025-06-30",
        dayOfWeek: "周日",
        title: "AI日报 - 2025-06-30",
        description: extractSummary(mdContent),
        dateRange: "2025-06-30 至 2025-07-01",
        sections: extractSections(mdContent)
    };
    
    // 创建7月1日的链接数据
    const july1Data = {
        date: "2025-07-01",
        dayOfWeek: "周一",
        title: "AI日报 - 2025-07-01",
        description: "详见6月30日综合报告",
        linkedContent: "2025-06-30",
        dateRange: "2025-06-30 至 2025-07-01",
        sections: {}
    };
    
    // 保存6月30日数据
    const june30Path = path.join(__dirname, '../data/2025-06-30.json');
    if (fs.existsSync(june30Path)) {
        fs.copyFileSync(june30Path, june30Path + '.backup-july01-fix');
    }
    fs.writeFileSync(june30Path, JSON.stringify(june30Data, null, 2));
    console.log('✅ 更新 2025-06-30.json');
    
    // 保存7月1日链接数据
    const july1Path = path.join(__dirname, '../data/2025-07-01.json');
    if (fs.existsSync(july1Path)) {
        fs.copyFileSync(july1Path, july1Path + '.backup-july01-fix');
    }
    fs.writeFileSync(july1Path, JSON.stringify(july1Data, null, 2));
    console.log('✅ 创建 2025-07-01.json (链接到6月30日)');
}

// 提取摘要
function extractSummary(content) {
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
    return 'AI行业最新动态与实战经验分享';
}

// 提取各个板块
function extractSections(content) {
    const sections = {};
    
    const sectionMappings = [
        { key: '今日热点 TOP 3', patterns: [/今日热点.*?TOP.*?3/i, /🔥.*?热门话题/i] },
        { key: '工具动态', patterns: [/🛠️?\s*工具[动情]态/i] },
        { key: '实战经验', patterns: [/💡\s*实战[经干]货/i] },
        { key: '行业情报', patterns: [/📊\s*行业[动情]态/i] },
        { key: '实用资源', patterns: [/🎯\s*实用资源/i, /💎\s*实用资源/i] },
        { key: '价格情报站', patterns: [/💰\s*价格情报/i] },
        { key: '热门问答', patterns: [/❓\s*热门问答/i, /💬\s*问答精选/i] },
        { key: '风险提醒', patterns: [/🚨\s*风险提醒/i] }
    ];
    
    for (const { key, patterns } of sectionMappings) {
        for (const pattern of patterns) {
            const match = content.match(new RegExp(pattern.source + '\\s*\\n+([\\s\\S]*?)(?=\\n(?:#{1,3}|🔥|🛠|💡|📊|🎯|💰|❓|🚨|$))', 'i'));
            if (match) {
                sections[key] = {
                    raw: match[1].trim(),
                    parsed: []
                };
                break;
            }
        }
        
        if (!sections[key]) {
            sections[key] = {
                raw: '',
                parsed: []
            };
        }
    }
    
    return sections;
}

// 运行
processJuly1st();
console.log('\n处理完成！');