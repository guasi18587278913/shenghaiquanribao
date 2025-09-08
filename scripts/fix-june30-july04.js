const fs = require('fs');
const path = require('path');

// 修复6月30日到7月4日的数据
function fixJuneJulyData() {
    const fixes = [
        {
            date: '2025-06-30',
            dayOfWeek: '周一',
            markdownFile: '历史日报整理/原始文档/2025-06-30(+7.1).md'
        },
        {
            date: '2025-07-01', 
            dayOfWeek: '周二',
            markdownFile: '历史日报整理/原始文档/2025-06-30(+7.1).md' // 同一个文件包含两天内容
        },
        {
            date: '2025-07-02',
            dayOfWeek: '周三',
            markdownFile: '历史日报整理/原始文档/2025-07-02.md'
        },
        {
            date: '2025-07-03',
            dayOfWeek: '周四',
            markdownFile: '历史日报整理/原始文档/2025-07-03.md'
        },
        {
            date: '2025-07-04',
            dayOfWeek: '周五',
            markdownFile: '历史日报整理/原始文档/2025-07-04.md'
        }
    ];

    fixes.forEach(fixInfo => {
        const jsonPath = path.join(__dirname, '..', 'data', `${fixInfo.date}.json`);
        const markdownPath = path.join(__dirname, '..', fixInfo.markdownFile);
        
        console.log(`\n📄 处理 ${fixInfo.date}...`);
        
        // 备份原文件
        const backupPath = jsonPath + '.backup-june-july-fix';
        if (fs.existsSync(jsonPath) && !fs.existsSync(backupPath)) {
            fs.copyFileSync(jsonPath, backupPath);
        }
        
        // 读取markdown文件
        let markdownContent = '';
        if (fs.existsSync(markdownPath)) {
            markdownContent = fs.readFileSync(markdownPath, 'utf8');
            console.log(`✅ 读取了markdown文件: ${fixInfo.markdownFile}`);
        } else {
            console.log(`⚠️ 未找到markdown文件: ${fixInfo.markdownFile}`);
        }
        
        // 创建新的数据结构
        const newData = {
            date: fixInfo.date,
            dayOfWeek: fixInfo.dayOfWeek,
            title: `AI日报 - ${fixInfo.date}`,
            description: '',
            sections: {
                '今日热点 TOP 3': { raw: '', parsed: [] },
                '工具动态': { raw: '', parsed: [] },
                '实战经验': { raw: '', parsed: [] },
                '行业情报': { raw: '', parsed: [] },
                '实用资源': { raw: '', parsed: [] },
                '价格情报站': { raw: '', parsed: [] },
                '热门问答': { raw: '', parsed: [] },
                '风险提醒': { raw: '', parsed: [] }
            }
        };
        
        // 解析markdown内容
        if (markdownContent) {
            // 特殊处理6月30日和7月1日（在同一个文件中）
            if (fixInfo.date === '2025-06-30' || fixInfo.date === '2025-07-01') {
                const datePattern = fixInfo.date === '2025-06-30' ? /06-30|6月30/i : /07-01|7月1日/i;
                const relevantContent = extractDateContent(markdownContent, datePattern);
                parseMarkdownToSections(relevantContent || markdownContent, newData);
            } else {
                parseMarkdownToSections(markdownContent, newData);
            }
        }
        
        // 生成summary和highlights
        generateSummaryAndHighlights(newData);
        
        // 保存文件
        fs.writeFileSync(jsonPath, JSON.stringify(newData, null, 2), 'utf8');
        
        // 统计
        let filledSections = 0;
        for (const section of Object.values(newData.sections)) {
            if (section.parsed && section.parsed.length > 0) {
                filledSections++;
            }
        }
        
        console.log(`✅ ${fixInfo.date} 修复完成！填充了 ${filledSections}/8 个板块`);
    });
    
    console.log('\n✨ 6月30日-7月4日数据修复完成！');
}

// 提取特定日期的内容
function extractDateContent(markdown, datePattern) {
    const lines = markdown.split('\n');
    let capturing = false;
    let content = [];
    
    for (const line of lines) {
        if (datePattern.test(line)) {
            capturing = true;
        } else if (capturing && /^\#{1,2}\s+(06-30|07-01|6月30|7月1)/.test(line) && !datePattern.test(line)) {
            // 遇到另一个日期标题，停止捕获
            break;
        }
        
        if (capturing) {
            content.push(line);
        }
    }
    
    return content.join('\n');
}

// 解析markdown内容到sections
function parseMarkdownToSections(markdown, data) {
    const lines = markdown.split('\n');
    let currentSection = null;
    let currentContent = [];
    
    for (const line of lines) {
        // 检测板块标题
        if (line.startsWith('## ') || line.startsWith('### ')) {
            // 保存前一个板块
            if (currentSection && currentContent.length > 0) {
                saveToSection(data, currentSection, currentContent.join('\n'));
            }
            
            // 识别新板块
            const title = line.replace(/^##+\s*/, '').trim();
            currentSection = mapToSectionKey(title);
            currentContent = [];
        } else if (currentSection) {
            currentContent.push(line);
        }
    }
    
    // 保存最后一个板块
    if (currentSection && currentContent.length > 0) {
        saveToSection(data, currentSection, currentContent.join('\n'));
    }
}

// 映射标题到section key
function mapToSectionKey(title) {
    const mappings = {
        '今日热点': '今日热点 TOP 3',
        '热点话题': '今日热点 TOP 3',
        '核心话题': '今日热点 TOP 3',
        'TOP': '今日热点 TOP 3',
        '工具': '工具动态',
        '工具情报': '工具动态',
        '新工具': '工具动态',
        '实战': '实战经验',
        '实战干货': '实战经验',
        '实践': '实战经验',
        '行业': '行业情报',
        '行业动态': '行业情报',
        '市场': '行业情报',
        '资源': '实用资源',
        '实用资源': '实用资源',
        '教程': '实用资源',
        '价格': '价格情报站',
        '费用': '价格情报站',
        '成本': '价格情报站',
        '问答': '热门问答',
        'Q&A': '热门问答',
        'QA': '热门问答',
        '风险': '风险提醒',
        '提醒': '风险提醒',
        '注意': '风险提醒'
    };
    
    for (const [key, value] of Object.entries(mappings)) {
        if (title.includes(key)) {
            return value;
        }
    }
    
    return null;
}

// 保存内容到对应板块
function saveToSection(data, sectionKey, content) {
    if (!sectionKey || !data.sections[sectionKey]) return;
    
    const cleanContent = content.trim();
    if (!cleanContent) return;
    
    data.sections[sectionKey].raw = cleanContent;
    
    // 解析内容
    if (sectionKey === '今日热点 TOP 3') {
        // 解析热点内容
        const items = extractTopItems(cleanContent);
        data.sections[sectionKey].parsed = items;
    } else if (sectionKey === '工具动态') {
        // 解析工具动态
        data.sections[sectionKey].parsed = [{
            type: 'topic',
            title: '工具更新',
            items: cleanContent.split('\n').filter(line => line.trim() && !line.startsWith('#')).slice(0, 5),
            source: null
        }];
    } else if (sectionKey === '热门问答') {
        // 解析问答
        const qaItems = extractQAItems(cleanContent);
        data.sections[sectionKey].parsed = qaItems;
    } else if (sectionKey === '风险提醒') {
        // 解析风险提醒
        data.sections[sectionKey].parsed = [{
            title: '风险提醒',
            content: cleanContent.replace(/^[#\-\*]\s*/gm, '').trim(),
            type: 'warning',
            source: null
        }];
    } else {
        // 通用解析
        const items = extractGenericItems(cleanContent);
        data.sections[sectionKey].parsed = items;
    }
}

// 提取TOP项目
function extractTopItems(content) {
    const items = [];
    const blocks = content.split(/\n(?=[\d\*\-]\s|#{3,4}\s)/);
    
    blocks.forEach((block, index) => {
        if (block.trim() && items.length < 3) {
            const cleanBlock = block.replace(/^[\d\*\-\.]\s*/, '').replace(/^##+\s*/, '').trim();
            if (cleanBlock) {
                items.push({
                    title: `热点${items.length + 1}`,
                    content: cleanBlock.substring(0, 200),
                    source: null
                });
            }
        }
    });
    
    return items;
}

// 提取问答项目
function extractQAItems(content) {
    const items = [];
    const qaPattern = /[QＱ问][\d\s]*[:：](.*?)[\n\r]+[AＡ答][\s]*[:：](.*?)(?=[QＱ问][\d\s]*[:：]|$)/gs;
    let match;
    
    while ((match = qaPattern.exec(content)) !== null) {
        items.push({
            question: match[1].trim(),
            answer: match[2].trim(),
            source: null
        });
    }
    
    return items;
}

// 提取通用项目
function extractGenericItems(content) {
    const items = [];
    const lines = content.split('\n').filter(line => line.trim());
    
    let currentItem = null;
    lines.forEach(line => {
        if (line.match(/^[\*\-\d\.]\s/) || line.match(/^#{3,4}\s/)) {
            if (currentItem) {
                items.push(currentItem);
            }
            currentItem = {
                title: line.replace(/^[\*\-\d\.#\s]+/, '').substring(0, 50),
                content: '',
                source: null
            };
        } else if (currentItem) {
            currentItem.content += (currentItem.content ? '\n' : '') + line;
        }
    });
    
    if (currentItem) {
        items.push(currentItem);
    }
    
    return items.slice(0, 5); // 限制最多5个项目
}

// 生成summary和highlights
function generateSummaryAndHighlights(data) {
    const summaryParts = [];
    const highlights = [];
    
    // 从今日热点提取
    if (data.sections['今日热点 TOP 3'].parsed.length > 0) {
        const hotTopic = data.sections['今日热点 TOP 3'].parsed[0];
        if (hotTopic.content) {
            summaryParts.push(hotTopic.content.substring(0, 100));
            highlights.push('🔥 ' + hotTopic.content.substring(0, 50));
        }
    }
    
    // 从工具动态提取
    if (data.sections['工具动态'].parsed.length > 0) {
        const tools = data.sections['工具动态'].parsed[0];
        if (tools.items && tools.items[0]) {
            const toolItem = typeof tools.items[0] === 'string' ? tools.items[0] : tools.items[0].content;
            summaryParts.push(toolItem.substring(0, 80));
            highlights.push('🛠 ' + toolItem.substring(0, 40));
        }
    }
    
    // 从实战经验提取
    if (data.sections['实战经验'].parsed.length > 0) {
        const practice = data.sections['实战经验'].parsed[0];
        if (practice.content) {
            highlights.push('💡 ' + practice.content.substring(0, 40));
        }
    }
    
    data.summary = summaryParts.join(' | ').substring(0, 200) || `${data.date} 日报内容`;
    data.highlights = highlights.slice(0, 3);
    
    // 确保至少有一个highlight
    if (data.highlights.length === 0) {
        data.highlights = [`📅 ${data.date} 日报`];
    }
}

// 执行修复
fixJuneJulyData();