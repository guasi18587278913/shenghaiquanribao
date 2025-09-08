const fs = require('fs');
const path = require('path');

// 处理所有原始文档目录下的markdown文件
async function processAllMarkdownFiles() {
    const markdownDir = path.join(__dirname, '..', '历史日报整理', '原始文档');
    const dataDir = path.join(__dirname, '..', 'data');
    
    console.log('📚 开始处理所有原始markdown文件...\n');
    
    // 读取所有markdown文件
    const files = fs.readdirSync(markdownDir).filter(file => file.endsWith('.md'));
    
    console.log(`找到 ${files.length} 个markdown文件\n`);
    
    let successCount = 0;
    let failCount = 0;
    
    for (const file of files) {
        try {
            // 提取日期
            const dateMatch = file.match(/(\d{4}-\d{2}-\d{2})/);
            if (!dateMatch) {
                console.log(`⚠️ 无法从文件名提取日期: ${file}`);
                failCount++;
                continue;
            }
            
            const dateStr = dateMatch[1];
            console.log(`📄 处理 ${dateStr}...`);
            
            // 读取markdown内容
            const markdownPath = path.join(markdownDir, file);
            const markdownContent = fs.readFileSync(markdownPath, 'utf8');
            
            // 解析并生成JSON
            const jsonData = parseMarkdownToJSON(markdownContent, dateStr);
            
            // 保存JSON文件
            const jsonPath = path.join(dataDir, `${dateStr}.json`);
            
            // 备份原有文件
            if (fs.existsSync(jsonPath)) {
                const backupPath = jsonPath + '.backup-reprocess';
                if (!fs.existsSync(backupPath)) {
                    fs.copyFileSync(jsonPath, backupPath);
                }
            }
            
            fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
            
            console.log(`✅ ${dateStr} 处理完成\n`);
            successCount++;
            
        } catch (error) {
            console.error(`❌ 处理 ${file} 时出错:`, error.message);
            failCount++;
        }
    }
    
    console.log('\n=============================');
    console.log(`✨ 处理完成！`);
    console.log(`✅ 成功: ${successCount} 个文件`);
    console.log(`❌ 失败: ${failCount} 个文件`);
}

// 解析markdown内容为JSON格式
function parseMarkdownToJSON(markdown, dateStr) {
    const date = new Date(dateStr);
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const dayOfWeek = days[date.getDay()];
    
    const jsonData = {
        date: dateStr,
        dayOfWeek: dayOfWeek,
        title: `AI日报 - ${dateStr}`,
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
        },
        summary: '',
        highlights: []
    };
    
    // 分析markdown结构
    const lines = markdown.split('\n');
    let currentSection = null;
    let sectionContent = [];
    let inCodeBlock = false;
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        
        // 检测代码块
        if (line.startsWith('```')) {
            inCodeBlock = !inCodeBlock;
            if (currentSection) {
                sectionContent.push(line);
            }
            continue;
        }
        
        // 在代码块中，直接添加内容
        if (inCodeBlock) {
            if (currentSection) {
                sectionContent.push(line);
            }
            continue;
        }
        
        // 检测一级或二级标题作为板块
        if (line.match(/^#{1,2}\s+/)) {
            // 保存前一个板块
            if (currentSection && sectionContent.length > 0) {
                processSection(jsonData, currentSection, sectionContent.join('\n'));
            }
            
            // 识别新板块
            const title = line.replace(/^#+\s*/, '').trim();
            currentSection = identifySection(title);
            sectionContent = [];
        } else if (currentSection) {
            sectionContent.push(line);
        }
    }
    
    // 保存最后一个板块
    if (currentSection && sectionContent.length > 0) {
        processSection(jsonData, currentSection, sectionContent.join('\n'));
    }
    
    // 生成summary和highlights
    generateSummaryAndHighlights(jsonData);
    
    // 设置description
    jsonData.description = jsonData.summary;
    
    return jsonData;
}

// 识别板块类型
function identifySection(title) {
    const mappings = {
        '今日热点': '今日热点 TOP 3',
        '热点话题': '今日热点 TOP 3',
        'TOP 3': '今日热点 TOP 3',
        '今日要点': '今日热点 TOP 3',
        '工具动态': '工具动态',
        '工具情报': '工具动态',
        '新工具': '工具动态',
        '实战经验': '实战经验',
        '实战干货': '实战经验',
        '实践': '实战经验',
        '行业情报': '行业情报',
        '行业动态': '行业情报',
        '市场': '行业情报',
        '实用资源': '实用资源',
        '资源': '实用资源',
        '教程': '实用资源',
        '价格情报': '价格情报站',
        '价格动态': '价格情报站',
        '费用': '价格情报站',
        '热门问答': '热门问答',
        '问答精选': '热门问答',
        'Q&A': '热门问答',
        '风险提醒': '风险提醒',
        '风险提示': '风险提醒',
        '注意事项': '风险提醒'
    };
    
    for (const [key, value] of Object.entries(mappings)) {
        if (title.includes(key)) {
            return value;
        }
    }
    
    return null;
}

// 处理板块内容
function processSection(data, sectionKey, content) {
    if (!sectionKey || !data.sections[sectionKey]) return;
    
    const cleanContent = content.trim();
    if (!cleanContent) return;
    
    data.sections[sectionKey].raw = cleanContent;
    
    // 根据板块类型进行特殊处理
    if (sectionKey === '今日热点 TOP 3') {
        data.sections[sectionKey].parsed = parseHotTopics(cleanContent);
    } else if (sectionKey === '工具动态') {
        data.sections[sectionKey].parsed = parseToolsSection(cleanContent);
    } else if (sectionKey === '热门问答') {
        data.sections[sectionKey].parsed = parseQASection(cleanContent);
    } else if (sectionKey === '风险提醒') {
        data.sections[sectionKey].parsed = parseRiskSection(cleanContent);
    } else if (sectionKey === '价格情报站') {
        data.sections[sectionKey].parsed = parsePriceSection(cleanContent);
    } else {
        data.sections[sectionKey].parsed = parseGeneralSection(cleanContent);
    }
}

// 解析热点话题
function parseHotTopics(content) {
    const items = [];
    const lines = content.split('\n');
    let currentItem = null;
    let itemContent = [];
    
    for (const line of lines) {
        // 检测编号项（1. 2. 3. 或 - * 开头）
        if (line.match(/^[\d\-\*]\.\s/) || line.match(/^[\-\*]\s/)) {
            if (currentItem && itemContent.length > 0) {
                currentItem.content = itemContent.join('\n').trim();
                items.push(currentItem);
            }
            
            const title = line.replace(/^[\d\-\*\.\s]+/, '').replace(/[：:].*/,'').trim();
            currentItem = {
                title: title || `热点${items.length + 1}`,
                content: '',
                source: null
            };
            itemContent = [line.replace(/^[\d\-\*\.\s]+/, '')];
        } else if (currentItem) {
            itemContent.push(line);
        }
    }
    
    // 添加最后一个项目
    if (currentItem && itemContent.length > 0) {
        currentItem.content = itemContent.join('\n').trim();
        items.push(currentItem);
    }
    
    // 如果没有解析到项目，将整体作为一个项目
    if (items.length === 0 && content.trim()) {
        items.push({
            title: '今日要点',
            content: content.trim().substring(0, 500),
            source: null
        });
    }
    
    return items.slice(0, 3);
}

// 解析工具板块
function parseToolsSection(content) {
    const lines = content.split('\n').filter(line => line.trim());
    const items = [];
    
    // 收集所有相关内容
    const toolItems = [];
    for (const line of lines) {
        if (line.trim() && !line.startsWith('#')) {
            toolItems.push(line.trim());
        }
    }
    
    if (toolItems.length > 0) {
        items.push({
            type: 'topic',
            title: '工具更新',
            items: toolItems.slice(0, 5),
            source: null
        });
    }
    
    return items;
}

// 解析问答板块
function parseQASection(content) {
    const items = [];
    const qaPattern = /(?:Q\d*[:：]|问[:：])(.*?)(?:\n|$)(?:A\d*[:：]|答[:：])([\s\S]*?)(?=Q\d*[:：]|问[:：]|$)/gi;
    let match;
    
    while ((match = qaPattern.exec(content)) !== null) {
        items.push({
            question: match[1].trim(),
            answer: match[2].trim(),
            source: null
        });
    }
    
    // 如果没有匹配到Q&A格式，尝试其他格式
    if (items.length === 0) {
        const lines = content.split('\n');
        let currentQ = null;
        let currentA = [];
        
        for (const line of lines) {
            if (line.match(/^[\*\-\d]\./)) {
                if (currentQ && currentA.length > 0) {
                    items.push({
                        question: currentQ,
                        answer: currentA.join(' ').trim(),
                        source: null
                    });
                }
                currentQ = line.replace(/^[\*\-\d\.\s]+/, '').trim();
                currentA = [];
            } else if (currentQ && line.trim()) {
                currentA.push(line.trim());
            }
        }
        
        if (currentQ && currentA.length > 0) {
            items.push({
                question: currentQ,
                answer: currentA.join(' ').trim(),
                source: null
            });
        }
    }
    
    return items;
}

// 解析风险提醒
function parseRiskSection(content) {
    return [{
        title: '风险提醒',
        content: content.replace(/^[\#\-\*]\s*/gm, '').trim(),
        type: 'warning',
        source: null
    }];
}

// 解析价格板块
function parsePriceSection(content) {
    const items = [];
    const lines = content.split('\n');
    
    // 检测是否包含表格
    if (content.includes('|')) {
        items.push({
            title: '价格信息',
            content: content,
            source: null
        });
    } else {
        // 解析列表形式的价格信息
        let currentItem = null;
        for (const line of lines) {
            if (line.match(/[\$￥¥]\d+/) || line.includes('价格') || line.includes('费用')) {
                if (currentItem) {
                    items.push(currentItem);
                }
                currentItem = {
                    title: '价格信息',
                    content: line.trim(),
                    source: null
                };
            } else if (currentItem) {
                currentItem.content += '\n' + line.trim();
            }
        }
        if (currentItem) {
            items.push(currentItem);
        }
    }
    
    return items;
}

// 解析通用板块
function parseGeneralSection(content) {
    const items = [];
    const lines = content.split('\n');
    let currentItem = null;
    let itemContent = [];
    
    for (const line of lines) {
        if (line.match(/^[\*\-\d]\./)) {
            if (currentItem && itemContent.length > 0) {
                currentItem.content = itemContent.join('\n').trim();
                items.push(currentItem);
            }
            
            const title = line.replace(/^[\*\-\d\.\s]+/, '').substring(0, 50);
            currentItem = {
                title: title || '要点',
                content: '',
                source: null
            };
            itemContent = [];
        } else if (currentItem) {
            itemContent.push(line);
        } else if (line.trim()) {
            // 如果没有明确的列表项，将内容作为一个整体
            if (!currentItem) {
                currentItem = {
                    title: '内容',
                    content: '',
                    source: null
                };
                itemContent = [];
            }
            itemContent.push(line);
        }
    }
    
    if (currentItem && itemContent.length > 0) {
        currentItem.content = itemContent.join('\n').trim();
        items.push(currentItem);
    }
    
    return items.slice(0, 5);
}

// 生成summary和highlights
function generateSummaryAndHighlights(data) {
    const summaryParts = [];
    const highlights = [];
    
    // 从今日热点提取
    if (data.sections['今日热点 TOP 3'].parsed.length > 0) {
        data.sections['今日热点 TOP 3'].parsed.forEach((item, index) => {
            if (index === 0 && item.content) {
                summaryParts.push(item.content.substring(0, 100));
            }
            if (index < 3 && item.title) {
                highlights.push(`🔥 ${item.title.substring(0, 40)}`);
            }
        });
    }
    
    // 从工具动态提取
    if (data.sections['工具动态'].parsed.length > 0) {
        const tools = data.sections['工具动态'].parsed[0];
        if (tools.items && tools.items[0]) {
            const firstItem = typeof tools.items[0] === 'string' ? tools.items[0] : tools.items[0].content;
            if (firstItem && summaryParts.length < 2) {
                summaryParts.push(firstItem.substring(0, 80));
            }
            if (highlights.length < 3) {
                highlights.push(`🛠 ${firstItem.substring(0, 40)}`);
            }
        }
    }
    
    // 从实战经验补充
    if (data.sections['实战经验'].parsed.length > 0 && highlights.length < 3) {
        const practice = data.sections['实战经验'].parsed[0];
        if (practice.title) {
            highlights.push(`💡 ${practice.title.substring(0, 40)}`);
        }
    }
    
    data.summary = summaryParts.join(' | ').substring(0, 200) || `${data.date} 日报内容`;
    data.highlights = highlights.length > 0 ? highlights.slice(0, 3) : [
        `📅 ${data.date} 日报`,
        '🤖 AI工具动态',
        '💡 实战分享'
    ];
}

// 执行处理
processAllMarkdownFiles().catch(console.error);