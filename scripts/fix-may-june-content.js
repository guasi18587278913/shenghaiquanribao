const fs = require('fs');
const path = require('path');
const IntelligentContentParser = require(path.join(__dirname, 'intelligent-content-parser'));

// 需要重新处理的日期（基于诊断结果）
const datesToFix = {
    // 5月份 - 有原始文件但JSON可能有问题
    may: [
        '2025-05-23', '2025-05-24', '2025-05-25', 
        '2025-05-26', '2025-05-27', '2025-05-28', '2025-05-29'
    ],
    // 6月初 - 内容可能不完整
    earlyJune: [
        '2025-06-01', '2025-06-02', '2025-06-03', '2025-06-04',
        '2025-06-05', '2025-06-06', '2025-06-07', '2025-06-08',
        '2025-06-09', '2025-06-10', '2025-06-11', '2025-06-12',
        '2025-06-13', '2025-06-14', '2025-06-15', '2025-06-16', '2025-06-17'
    ],
    // 7月初 - 内容未正确分类
    earlyJuly: [
        '2025-07-01', '2025-07-02', '2025-07-03', 
        '2025-07-04', '2025-07-05'
    ]
};

// 改进的内容解析函数
function parseContentImproved(content, dateStr) {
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

    // 检查是否有标准板块标记
    const hasStandardMarkers = 
        content.includes('🔥') || content.includes('🛠️') || 
        content.includes('💡') || content.includes('📊');

    if (hasStandardMarkers) {
        // 使用标准解析
        return parseStructuredContent(content);
    }

    // 对于5月份的内容，通常是列表格式
    if (dateStr.startsWith('2025-05')) {
        return parseMayContent(content);
    }

    // 对于7月初的内容，尝试更智能的分类
    if (dateStr.startsWith('2025-07-0')) {
        return parseJulyContent(content);
    }

    // 默认使用智能解析器
    return IntelligentContentParser.parse(content);
}

// 解析5月份的列表格式内容
function parseMayContent(content) {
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

    const lines = content.split('\n');
    let currentSection = '今日热点 TOP 3';
    let currentContent = [];
    let itemCount = 0;

    for (const line of lines) {
        const trimmedLine = line.trim();
        
        // 跳过标题和空行
        if (!trimmedLine || trimmedLine.startsWith('#')) continue;

        // 检测工具相关内容
        if (trimmedLine.match(/cursor|claude|gpt|gemini|api|工具|插件/i)) {
            currentSection = '工具动态';
        }
        // 检测实战内容
        else if (trimmedLine.match(/项目|开发|代码|实现|搭建|部署/i)) {
            currentSection = '实战经验';
        }
        // 检测问答内容
        else if (trimmedLine.match(/问题|解决|如何|为什么|Q:|A:/i)) {
            currentSection = '热门问答';
        }
        // 检测资源内容
        else if (trimmedLine.match(/链接|资源|教程|文档|github/i)) {
            currentSection = '实用资源';
        }
        // 检测价格内容
        else if (trimmedLine.match(/价格|费用|免费|付费|\$|￥/i)) {
            currentSection = '价格情报站';
        }
        // 前3条作为热点
        else if (itemCount < 3) {
            currentSection = '今日热点 TOP 3';
        }

        // 添加内容到当前板块
        if (!sections[currentSection].raw) {
            sections[currentSection].raw = trimmedLine;
        } else {
            sections[currentSection].raw += '\n' + trimmedLine;
        }

        itemCount++;
    }

    // 为每个有内容的板块生成parsed
    for (const [sectionName, sectionData] of Object.entries(sections)) {
        if (sectionData.raw) {
            sections[sectionName].parsed = generateParsedContent(sectionData.raw, sectionName);
        }
    }

    return sections;
}

// 解析7月初的内容（改进分类）
function parseJulyContent(content) {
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

    // 将内容分段
    const paragraphs = content.split(/\n\n+/).filter(p => p.trim());
    
    // 分配到不同板块
    paragraphs.forEach((para, index) => {
        const lowerPara = para.toLowerCase();
        
        // 根据内容特征分配到板块
        if (index < 3) {
            // 前三段作为热点
            sections['今日热点 TOP 3'].raw += para + '\n\n';
        } else if (lowerPara.includes('工具') || lowerPara.includes('cursor') || 
                   lowerPara.includes('claude') || lowerPara.includes('api')) {
            sections['工具动态'].raw += para + '\n\n';
        } else if (lowerPara.includes('项目') || lowerPara.includes('实战') || 
                   lowerPara.includes('开发')) {
            sections['实战经验'].raw += para + '\n\n';
        } else if (lowerPara.includes('问') || lowerPara.includes('答') || 
                   lowerPara.includes('解决')) {
            sections['热门问答'].raw += para + '\n\n';
        } else if (lowerPara.includes('链接') || lowerPara.includes('资源') || 
                   lowerPara.includes('github')) {
            sections['实用资源'].raw += para + '\n\n';
        } else {
            // 默认放到行业情报
            sections['行业情报'].raw += para + '\n\n';
        }
    });

    // 生成parsed内容
    for (const [sectionName, sectionData] of Object.entries(sections)) {
        if (sectionData.raw) {
            sections[sectionName].parsed = generateParsedContent(sectionData.raw, sectionName);
        }
    }

    return sections;
}

// 解析标准格式内容
function parseStructuredContent(content) {
    // 使用智能解析器的标准解析
    return IntelligentContentParser.parseStructuredContent(content);
}

// 生成parsed内容
function generateParsedContent(rawContent, sectionName) {
    if (!rawContent) return [];

    const parsed = [];
    
    if (sectionName === '工具动态') {
        const items = rawContent.split('\n').filter(line => line.trim()).slice(0, 5);
        parsed.push({
            type: 'topic',
            title: '工具更新',
            items: items,
            source: null
        });
    } else if (sectionName === '热门问答') {
        // 尝试提取问答对
        const lines = rawContent.split('\n').filter(line => line.trim());
        let question = '';
        let answer = '';
        
        for (const line of lines) {
            if (line.match(/^Q:|问:/)) {
                if (question && answer) {
                    parsed.push({ question, answer, source: null });
                }
                question = line.replace(/^Q:|问:/, '').trim();
                answer = '';
            } else if (line.match(/^A:|答:/)) {
                answer = line.replace(/^A:|答:/, '').trim();
            } else if (question && !answer) {
                answer = line;
            }
        }
        
        if (question && answer) {
            parsed.push({ question, answer, source: null });
        }
        
        // 如果没有找到问答对，创建一个通用的
        if (parsed.length === 0) {
            parsed.push({
                question: '今日讨论要点',
                answer: rawContent.substring(0, 500),
                source: null
            });
        }
    } else {
        // 其他板块
        const paragraphs = rawContent.split(/\n\n+/).filter(p => p.trim());
        paragraphs.slice(0, 3).forEach((para, index) => {
            parsed.push({
                title: `要点${index + 1}`,
                content: para.trim(),
                source: null
            });
        });
    }

    return parsed;
}

// 处理单个日期
async function processDate(dateStr) {
    console.log(`\n处理 ${dateStr}:`);
    
    const jsonPath = path.join(__dirname, '..', 'data', `${dateStr}.json`);
    const mdDir = path.join(__dirname, '..', '历史日报整理', '原始文档');
    
    // 查找对应的Markdown文件
    let mdPath = null;
    let mdContent = null;
    
    // 直接查找对应日期的文件
    const directPath = path.join(mdDir, `${dateStr}.md`);
    if (fs.existsSync(directPath)) {
        mdPath = directPath;
    } else {
        // 查找包含该日期的文件
        const files = fs.readdirSync(mdDir);
        for (const file of files) {
            if (file.includes(dateStr.substring(5))) { // 去掉年份
                mdPath = path.join(mdDir, file);
                break;
            }
        }
    }
    
    if (!mdPath) {
        console.log('  ❌ 找不到Markdown文件');
        return false;
    }
    
    console.log(`  📄 找到文件: ${path.basename(mdPath)}`);
    
    // 读取Markdown内容
    mdContent = fs.readFileSync(mdPath, 'utf8');
    
    // 清理内容
    const cleanedContent = mdContent
        .split('\n')
        .filter(line => !line.startsWith('# AI日报'))
        .join('\n')
        .trim();
    
    // 解析内容
    console.log('  🔄 解析内容...');
    const sections = parseContentImproved(cleanedContent, dateStr);
    
    // 读取或创建JSON
    let jsonData = {};
    if (fs.existsSync(jsonPath)) {
        const existing = fs.readFileSync(jsonPath, 'utf8');
        jsonData = JSON.parse(existing);
    } else {
        jsonData = {
            date: dateStr,
            dayOfWeek: getDayOfWeek(dateStr),
            title: `AI日报 - ${dateStr}`,
            description: ''
        };
    }
    
    // 更新sections
    jsonData.sections = sections;
    
    // 更新描述
    if (!jsonData.description || jsonData.description.length < 50) {
        jsonData.description = cleanedContent.substring(0, 200) + '...';
    }
    
    // 备份原文件（如果存在）
    if (fs.existsSync(jsonPath)) {
        const backupPath = jsonPath + '.backup-may-june-fix';
        if (!fs.existsSync(backupPath)) {
            fs.copyFileSync(jsonPath, backupPath);
        }
    }
    
    // 保存文件
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    
    // 统计结果
    let filledSections = 0;
    for (const section of Object.values(sections)) {
        if (section.parsed && section.parsed.length > 0) {
            filledSections++;
        }
    }
    
    console.log(`  ✅ 处理成功，填充了 ${filledSections}/8 个板块`);
    return true;
}

// 获取星期几
function getDayOfWeek(dateStr) {
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const date = new Date(dateStr);
    return days[date.getDay()];
}

// 主函数
async function main() {
    console.log('========================================');
    console.log('🔧 修复5月和6月初的内容问题');
    console.log('========================================');
    
    const results = {
        may: { success: 0, failed: 0 },
        earlyJune: { success: 0, failed: 0 },
        earlyJuly: { success: 0, failed: 0 }
    };
    
    // 处理5月份
    console.log('\n📅 处理5月份数据...');
    for (const date of datesToFix.may) {
        const success = await processDate(date);
        if (success) {
            results.may.success++;
        } else {
            results.may.failed++;
        }
    }
    
    // 处理6月初
    console.log('\n📅 处理6月初数据...');
    for (const date of datesToFix.earlyJune) {
        const success = await processDate(date);
        if (success) {
            results.earlyJune.success++;
        } else {
            results.earlyJune.failed++;
        }
    }
    
    // 处理7月初
    console.log('\n📅 处理7月初数据...');
    for (const date of datesToFix.earlyJuly) {
        const success = await processDate(date);
        if (success) {
            results.earlyJuly.success++;
        } else {
            results.earlyJuly.failed++;
        }
    }
    
    // 输出统计
    console.log('\n========================================');
    console.log('📊 处理结果统计');
    console.log('========================================');
    console.log(`5月份: ✅ ${results.may.success} 成功, ❌ ${results.may.failed} 失败`);
    console.log(`6月初: ✅ ${results.earlyJune.success} 成功, ❌ ${results.earlyJune.failed} 失败`);
    console.log(`7月初: ✅ ${results.earlyJuly.success} 成功, ❌ ${results.earlyJuly.failed} 失败`);
    
    const total = {
        success: results.may.success + results.earlyJune.success + results.earlyJuly.success,
        failed: results.may.failed + results.earlyJune.failed + results.earlyJuly.failed
    };
    
    console.log(`\n总计: ✅ ${total.success} 成功, ❌ ${total.failed} 失败`);
    
    console.log('\n✨ 处理完成！');
    console.log('💡 提示: 请刷新网站查看修复效果');
}

// 执行
main().catch(console.error);