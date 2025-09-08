#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// 修复数据重复和错位问题
function fixDataIssues(dateStr) {
    const filePath = path.join(__dirname, `../data/${dateStr}.json`);
    
    if (!fs.existsSync(filePath)) {
        console.log(`文件不存在: ${filePath}`);
        return false;
    }
    
    try {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        let hasIssues = false;
        
        // 1. 检查并修复内容重复
        if (data.sections) {
            Object.keys(data.sections).forEach(sectionName => {
                const section = data.sections[sectionName];
                
                if (section.raw) {
                    // 检测重复内容
                    const lines = section.raw.split('\n');
                    const uniqueContent = [];
                    const seenContent = new Set();
                    
                    lines.forEach(line => {
                        const trimmedLine = line.trim();
                        if (trimmedLine && !seenContent.has(trimmedLine)) {
                            uniqueContent.push(line);
                            seenContent.add(trimmedLine);
                        }
                    });
                    
                    // 如果有重复，更新内容
                    if (uniqueContent.length < lines.length) {
                        section.raw = uniqueContent.join('\n');
                        hasIssues = true;
                        console.log(`  修复 ${sectionName} 的重复内容`);
                    }
                    
                    // 检测大段重复
                    const chunks = section.raw.split(/\n\n+/);
                    const uniqueChunks = [];
                    const seenChunks = new Set();
                    
                    chunks.forEach(chunk => {
                        const normalizedChunk = chunk.trim().substring(0, 100); // 用前100字符作为签名
                        if (chunk.trim() && !seenChunks.has(normalizedChunk)) {
                            uniqueChunks.push(chunk);
                            seenChunks.add(normalizedChunk);
                        }
                    });
                    
                    if (uniqueChunks.length < chunks.length) {
                        section.raw = uniqueChunks.join('\n\n');
                        hasIssues = true;
                        console.log(`  修复 ${sectionName} 的大段重复`);
                    }
                }
            });
        }
        
        // 2. 修复错位的问答内容
        if (data.sections['今日热点 TOP 3']) {
            const hotTopics = data.sections['今日热点 TOP 3'];
            
            // 检查是否包含问答内容
            if (hotTopics.raw && hotTopics.raw.includes('**Q：')) {
                // 这是问答内容，应该移到热门问答板块
                if (!data.sections['热门问答']) {
                    data.sections['热门问答'] = { raw: '', parsed: [] };
                }
                
                // 提取问答内容
                const qaContent = hotTopics.raw;
                data.sections['热门问答'].raw = qaContent;
                
                // 清空错误的热点内容
                data.sections['今日热点 TOP 3'].raw = '';
                data.sections['今日热点 TOP 3'].parsed = [];
                
                hasIssues = true;
                console.log('  修复错位的问答内容');
            }
        }
        
        // 3. 重新解析parsed字段
        Object.keys(data.sections).forEach(sectionName => {
            const section = data.sections[sectionName];
            
            if (section.raw && section.parsed) {
                // 根据不同板块重新解析
                section.parsed = parseSection(sectionName, section.raw);
            }
        });
        
        if (hasIssues) {
            // 备份原文件
            const backupPath = filePath + '.backup-fix-' + Date.now();
            fs.copyFileSync(filePath, backupPath);
            console.log(`  备份原文件到: ${path.basename(backupPath)}`);
            
            // 保存修复后的数据
            fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
            console.log(`  ✅ 已修复: ${dateStr}`);
            return true;
        } else {
            console.log(`  ✓ 无需修复: ${dateStr}`);
            return false;
        }
        
    } catch (error) {
        console.error(`处理 ${dateStr} 时出错:`, error.message);
        return false;
    }
}

// 解析不同板块的内容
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
    const sections = content.split(/\n(?=[^\s])/);
    
    let currentTopic = null;
    
    sections.forEach(section => {
        section = section.trim();
        if (!section) return;
        
        // 检查是否是新话题的开始
        if (!section.startsWith(' ') && !section.startsWith('\t')) {
            if (currentTopic) {
                topics.push(currentTopic);
            }
            
            // 提取标题和内容
            const lines = section.split('\n');
            const title = lines[0].replace(/^\*\*/, '').replace(/\*\*$/, '').trim();
            const content = lines.slice(1).join('\n').trim();
            
            currentTopic = {
                title: title,
                content: content,
                source: null
            };
        } else if (currentTopic) {
            // 添加到当前话题的内容
            currentTopic.content += '\n' + section;
        }
    });
    
    if (currentTopic) {
        topics.push(currentTopic);
    }
    
    return topics;
}

// 解析工具动态
function parseToolNews(content) {
    const items = [];
    const sections = content.split(/\n\n+/);
    
    sections.forEach(section => {
        const lines = section.trim().split('\n');
        if (lines.length === 0) return;
        
        const firstLine = lines[0];
        const restLines = lines.slice(1).join('\n');
        
        if (firstLine && !firstLine.startsWith(' ')) {
            items.push({
                type: 'topic',
                title: firstLine.replace(/^\*\*/, '').replace(/\*\*$/, '').trim(),
                items: parseListItems(restLines),
                source: null
            });
        }
    });
    
    return items;
}

// 解析列表项
function parseListItems(content) {
    const items = [];
    const lines = content.split('\n');
    
    lines.forEach(line => {
        line = line.trim();
        if (line.startsWith('-') || line.startsWith('•')) {
            items.push({
                type: 'list',
                prefix: line[0],
                text: line.substring(1).trim(),
                source: null
            });
        }
    });
    
    return items;
}

// 解析实战经验
function parsePractice(content) {
    return parseToolNews(content); // 使用相同的解析逻辑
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
        
        // 判断类型
        if (firstLine.includes('公司') || firstLine.includes('企业')) {
            result.companies.push({
                type: 'company',
                company: firstLine,
                news: restContent,
                source: null
            });
        } else if (firstLine.includes('产品') || firstLine.includes('发布')) {
            result.products.push({
                type: 'product',
                name: firstLine,
                description: restContent,
                source: null
            });
        } else if (firstLine.includes('融资') || firstLine.includes('收购')) {
            result.revenue.push({
                type: 'revenue',
                title: firstLine,
                details: restContent,
                source: null
            });
        }
    });
    
    return result;
}

// 解析问答
function parseQA(content) {
    const qas = [];
    const sections = content.split(/(?=\*\*Q\d*:|Q\d*:)/);
    
    sections.forEach(section => {
        section = section.trim();
        if (!section) return;
        
        // 提取问题和答案
        const qaMatch = section.match(/(\*\*Q\d*:.*?\*\*|Q\d*:.*?)[\n\s]+(A:|答案：|回答：)?\s*([\s\S]*)/);
        
        if (qaMatch) {
            qas.push({
                type: 'qa',
                question: qaMatch[1].replace(/\*\*/g, '').trim(),
                answer: qaMatch[3].trim(),
                source: null
            });
        }
    });
    
    return qas;
}

// 解析风险提醒
function parseRiskWarning(content) {
    const warnings = [];
    const sections = content.split(/\n\n+/);
    
    sections.forEach(section => {
        section = section.trim();
        if (!section) return;
        
        const lines = section.split('\n');
        const title = lines[0].replace(/^\*\*/, '').replace(/\*\*$/, '').trim();
        const content = lines.slice(1).join('\n').trim();
        
        warnings.push({
            type: 'risk',
            title: title,
            content: content,
            source: null
        });
    });
    
    return warnings;
}

// 主函数
function main() {
    const args = process.argv.slice(2);
    
    if (args.length === 0) {
        console.log('用法: node fix-data-issues.js <date> 或 node fix-data-issues.js --all');
        console.log('示例: node fix-data-issues.js 2025-07-10');
        console.log('      node fix-data-issues.js --all');
        return;
    }
    
    if (args[0] === '--all') {
        // 修复所有文件
        const dataDir = path.join(__dirname, '../data');
        const files = fs.readdirSync(dataDir)
            .filter(f => f.endsWith('.json') && !f.includes('backup') && f !== 'index.json')
            .sort();
        
        console.log(`准备检查并修复 ${files.length} 个文件...\n`);
        
        let fixedCount = 0;
        files.forEach(file => {
            const dateStr = file.replace('.json', '');
            console.log(`检查 ${dateStr}:`);
            if (fixDataIssues(dateStr)) {
                fixedCount++;
            }
        });
        
        console.log(`\n总计: 修复了 ${fixedCount} 个文件`);
    } else {
        // 修复指定日期
        const dateStr = args[0];
        console.log(`检查并修复 ${dateStr} 的数据...`);
        fixDataIssues(dateStr);
    }
}

// 运行主函数
main();