#!/usr/bin/env node

/**
 * 修复2025-07-23日报的今日热点TOP3数据转换问题
 * 问题：原始MD文档使用emoji格式而非标准markdown标题格式，导致转换脚本无法识别
 */

const fs = require('fs');
const path = require('path');

function fixHotTopicsData() {
    const mdFilePath = path.join(__dirname, '../历史日报整理/原始文档/2025-07-23.md');
    const jsonFilePath = path.join(__dirname, '../data/2025-07-23.json');
    
    console.log('修复2025-07-23的今日热点数据...');
    
    // 读取原始MD文档
    if (!fs.existsSync(mdFilePath)) {
        console.error('原始MD文档不存在:', mdFilePath);
        return;
    }
    
    const mdContent = fs.readFileSync(mdFilePath, 'utf-8');
    
    // 提取今日热点内容（从🔥 今日热点 TOP 3到🛠️ 工具动态之间的内容）
    const hotTopicsMatch = mdContent.match(/🔥 今日热点 TOP 3\s*\n([\s\S]*?)(?=🛠️ 工具动态)/);
    
    if (!hotTopicsMatch) {
        console.error('无法找到今日热点内容');
        return;
    }
    
    const hotTopicsContent = hotTopicsMatch[1].trim();
    console.log('提取到的今日热点内容长度:', hotTopicsContent.length);
    
    // 手动识别3个主要热点标题（基于MD文档的实际结构）
    const topics = [];
    
    // 按照双换行分割大段落
    const paragraphs = hotTopicsContent.split('\n\n').filter(p => p.trim());
    
    for (let paragraph of paragraphs) {
        const lines = paragraph.trim().split('\n');
        const firstLine = lines[0].trim();
        
        // 检测主要热点标题的特征：
        // 1. 是段落的第一行
        // 2. 不以引号、"核心内容："、"关键数据："、"重要观点："开头
        // 3. 长度较长且包含中文冒号
        if (firstLine && 
            !firstLine.startsWith('"') && 
            !firstLine.startsWith('核心内容：') && 
            !firstLine.startsWith('关键数据：') && 
            !firstLine.startsWith('重要观点：') &&
            firstLine.length > 10 &&
            firstLine.includes('：')) {
            
            topics.push({
                title: firstLine,
                content: paragraph.trim()
            });
        }
    }
    
    // 如果检测到的数量不是3个，手动指定（基于实际内容）
    if (topics.length !== 3) {
        console.log('自动检测数量不正确，使用手动方式...');
        topics.length = 0; // 清空
        
        // 手动定义3个热点（基于原始文档分析）
        const topic1Start = hotTopicsContent.indexOf('AI编程助手热议');
        const topic2Start = hotTopicsContent.indexOf('内容工具引法律风险');
        const topic3Start = hotTopicsContent.indexOf('"像素级复刻"网站AI引关注');
        
        if (topic1Start !== -1 && topic2Start !== -1 && topic3Start !== -1) {
            topics.push({
                title: 'AI编程助手热议：从"辅助"到"主导"，机遇与陷阱并存',
                content: hotTopicsContent.substring(topic1Start, topic2Start).trim()
            });
            
            topics.push({
                title: '内容工具引法律风险：Get笔记被腾讯举报敲响警钟',
                content: hotTopicsContent.substring(topic2Start, topic3Start).trim()
            });
            
            topics.push({
                title: '"像素级复刻"网站AI引关注：产品开发门槛再被颠覆',
                content: hotTopicsContent.substring(topic3Start).trim()
            });
        }
    }
    
    console.log('检测到的热点数量:', topics.length);
    topics.forEach((topic, index) => {
        console.log(`热点${index + 1}:`, topic.title.substring(0, 50) + '...');
    });
    
    // 构建正确的JSON数据结构
    const hotTopicsData = {
        raw: hotTopicsContent,
        parsed: topics.map(topic => ({
            type: 'topic',
            title: topic.title,
            content: topic.content.trim(),
            source: null
        }))
    };
    
    // 读取现有JSON文件
    if (!fs.existsSync(jsonFilePath)) {
        console.error('JSON文件不存在:', jsonFilePath);
        return;
    }
    
    const jsonData = JSON.parse(fs.readFileSync(jsonFilePath, 'utf-8'));
    
    // 更新今日热点数据
    jsonData.sections['今日热点 TOP 3'] = hotTopicsData;
    
    // 写回文件
    fs.writeFileSync(jsonFilePath, JSON.stringify(jsonData, null, 2), 'utf-8');
    
    console.log('✅ 修复完成！');
    console.log('- 今日热点数量:', hotTopicsData.parsed.length);
    console.log('- Raw内容长度:', hotTopicsData.raw.length);
    console.log('- JSON文件已更新:', jsonFilePath);
}

// 主函数：检查转换脚本的问题
function analyzeConversionIssue() {
    const scriptPath = path.join(__dirname, 'convert-md-to-json.js');
    console.log('\n分析转换脚本的问题...');
    
    if (!fs.existsSync(scriptPath)) {
        console.log('转换脚本不存在，可能使用其他转换方法');
        return;
    }
    
    const scriptContent = fs.readFileSync(scriptPath, 'utf-8');
    
    // 检查是否使用标准的markdown标题正则
    const titleRegexMatch = scriptContent.match(/\/\^#{1,3}\\s\+\(.+\)\$\/gm/);
    if (titleRegexMatch) {
        console.log('❌ 发现问题：转换脚本使用标准markdown标题格式');
        console.log('   正则表达式:', titleRegexMatch[0]);
        console.log('   这无法匹配emoji格式的标题如："🔥 今日热点 TOP 3"');
        
        console.log('\n💡 建议修复方案:');
        console.log('1. 修改正则表达式支持emoji格式标题');
        console.log('2. 或者将原始MD文档标准化为markdown格式');
        console.log('3. 添加特殊处理逻辑来识别emoji标题');
    }
}

if (require.main === module) {
    fixHotTopicsData();
    analyzeConversionIssue();
}

module.exports = { fixHotTopicsData, analyzeConversionIssue };