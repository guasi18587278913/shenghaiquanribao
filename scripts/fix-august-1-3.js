#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// 手动创建8月1-3日的数据
function createAugustData() {
    // 读取原始Markdown文件
    const mdPath = path.join(__dirname, '../历史日报整理/原始文档/2025-08-01(-03).md');
    const mdContent = fs.readFileSync(mdPath, 'utf8');
    
    // 创建8月1日的完整数据
    const aug1Data = {
        date: "2025-08-01",
        dayOfWeek: "周四",
        title: "AI日报 - 2025-08-01",
        description: "Claude Code引发效率革命、自动化工具N8N成新宠、API服务稳定性挑战凸显",
        sections: {
            "今日热点 TOP 3": {
                raw: mdContent.match(/今日热点 TOP 3\n\n([\s\S]*?)(?=\n🛠️ 工具动态|\n\n🛠️)/)?.[1] || "",
                parsed: []
            },
            "工具动态": {
                raw: mdContent.match(/🛠️ 工具动态\n\n([\s\S]*?)(?=\n💡 实战经验|\n\n💡)/)?.[1] || "",
                parsed: []
            },
            "实战经验": {
                raw: mdContent.match(/💡 实战经验\n\n([\s\S]*?)(?=\n📊 行业情报|\n\n📊)/)?.[1] || "",
                parsed: []
            },
            "行业情报": {
                raw: mdContent.match(/📊 行业情报\n\n([\s\S]*?)(?=\n🎯 实用资源|\n\n🎯)/)?.[1] || "",
                parsed: []
            },
            "实用资源": {
                raw: mdContent.match(/🎯 实用资源\n\n([\s\S]*?)(?=\n❓ 热门问答|\n\n❓)/)?.[1] || "",
                parsed: []
            },
            "热门问答": {
                raw: mdContent.match(/❓ 热门问答\n\n([\s\S]*?)(?=\n🚨 风险提醒|\n\n🚨)/)?.[1] || "",
                parsed: []
            },
            "风险提醒": {
                raw: mdContent.match(/🚨 风险提醒\n\n([\s\S]*?)$/)?.[1] || "",
                parsed: []
            }
        }
    };
    
    // 解析每个板块
    Object.keys(aug1Data.sections).forEach(sectionName => {
        const section = aug1Data.sections[sectionName];
        if (section.raw) {
            section.parsed = parseSection(sectionName, section.raw);
        }
    });
    
    // 保存8月1日数据
    const aug1Path = path.join(__dirname, '../data/2025-08-01.json');
    fs.writeFileSync(aug1Path, JSON.stringify(aug1Data, null, 2));
    console.log('✅ 创建 2025-08-01.json');
    
    // 创建8月2日和8月3日的链接文件
    const linkedDates = [
        { date: '2025-08-02', dayOfWeek: '周五' },
        { date: '2025-08-03', dayOfWeek: '周六' }
    ];
    
    linkedDates.forEach(({ date, dayOfWeek }) => {
        const linkedData = {
            date: date,
            dayOfWeek: dayOfWeek,
            title: `AI日报 - ${date}`,
            description: "详见8月1日综合报告",
            linkedContent: "2025-08-01",
            dateRange: "2025-08-01 至 2025-08-03",
            sections: {}
        };
        
        const filePath = path.join(__dirname, `../data/${date}.json`);
        fs.writeFileSync(filePath, JSON.stringify(linkedData, null, 2));
        console.log(`✅ 创建 ${date}.json (链接到8月1日)`);
    });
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
    const sections = content.split(/\n(?=[A-Za-z\u4e00-\u9fa5])/);
    
    sections.forEach(section => {
        section = section.trim();
        if (!section) return;
        
        // 提取标题和内容
        const lines = section.split('\n');
        const title = lines[0].trim();
        const contentLines = lines.slice(1).join('\n').trim();
        
        if (title && contentLines) {
            topics.push({
                title: title,
                content: contentLines,
                source: null
            });
        }
    });
    
    return topics;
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
            title: lines[0].replace(/^工具名称：/, '').trim(),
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
        
        // 简单分类
        if (firstLine.includes('Google') || firstLine.includes('公司')) {
            result.companies.push({
                type: 'company',
                company: firstLine,
                news: restContent,
                source: null
            });
        } else {
            result.products.push({
                type: 'product',
                name: firstLine,
                description: restContent,
                source: null
            });
        }
    });
    
    return result;
}

// 解析实用资源
function parseResources(content) {
    return [{
        type: 'section',
        title: '工具推荐',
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
    const sections = content.split(/(?=Q\d*:|问题：)/);
    
    sections.forEach(section => {
        section = section.trim();
        if (!section) return;
        
        const lines = section.split('\n');
        if (lines.length > 0) {
            qas.push({
                type: 'qa',
                question: lines[0],
                answer: lines.slice(1).join('\n').trim(),
                source: null
            });
        }
    });
    
    return qas;
}

// 解析风险提醒
function parseRiskWarning(content) {
    return [{
        type: 'risk',
        title: '风险提醒',
        content: content,
        source: null
    }];
}

// 运行
createAugustData();
console.log('\n处理完成！');