const fs = require('fs');
const path = require('path');

// 修复6月30日到7月4日的数据
function fixJuneJulyData() {
    const fixes = [
        {
            date: '2025-06-30',
            dayOfWeek: '周日',
            markdownFile: '历史日报整理/原始文档/2025-06-30(+7.1).md'
        },
        {
            date: '2025-07-01', 
            dayOfWeek: '周一',
            markdownFile: '历史日报整理/原始文档/2025-06-30(+7.1).md'
        },
        {
            date: '2025-07-02',
            dayOfWeek: '周二',
            markdownFile: '历史日报整理/原始文档/2025-07-02.md'
        },
        {
            date: '2025-07-03',
            dayOfWeek: '周三',
            markdownFile: '历史日报整理/原始文档/2025-07-03.md'
        },
        {
            date: '2025-07-04',
            dayOfWeek: '周四',
            markdownFile: '历史日报整理/原始文档/2025-07-04.md'
        }
    ];

    fixes.forEach(fixInfo => {
        const jsonPath = path.join(__dirname, '..', 'data', `${fixInfo.date}.json`);
        const markdownPath = path.join(__dirname, '..', fixInfo.markdownFile);
        
        console.log(`\n📄 处理 ${fixInfo.date}...`);
        
        // 备份原文件
        const backupPath = jsonPath + '.backup-june-july-fix-v2';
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
            return;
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
        parseMarkdownContent(markdownContent, newData, fixInfo.date);
        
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

// 解析markdown内容
function parseMarkdownContent(markdown, data, date) {
    const lines = markdown.split('\n');
    
    // 提取核心话题作为今日热点
    const hotTopics = [];
    const toolsInfo = [];
    const practiceInfo = [];
    const industryInfo = [];
    const resourcesInfo = [];
    const priceInfo = [];
    const qaInfo = [];
    const riskInfo = [];
    
    let currentSection = '';
    let buffer = [];
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        
        // 识别关键段落
        if (line.includes('🔥 核心话题') || line.includes('核心话题')) {
            currentSection = 'hot';
            continue;
        } else if (line.includes('Claude Code') || line.includes('Cursor') || line.includes('工具')) {
            currentSection = 'tools';
        } else if (line.includes('实战') || line.includes('工作流') || line.includes('方法论')) {
            currentSection = 'practice';
        } else if (line.includes('市场') || line.includes('趋势') || line.includes('行业')) {
            currentSection = 'industry';
        } else if (line.includes('资源') || line.includes('教程') || line.includes('分享')) {
            currentSection = 'resources';
        } else if (line.includes('价格') || line.includes('订阅') || line.includes('成本') || line.includes('美元') || line.includes('$')) {
            currentSection = 'price';
        } else if (line.match(/[QＱ问][:：]/)) {
            currentSection = 'qa';
        } else if (line.includes('风险') || line.includes('封号') || line.includes('警告')) {
            currentSection = 'risk';
        }
        
        // 收集内容
        if (currentSection === 'hot' && line.trim() && !line.includes('各联系人')) {
            if (line.startsWith('-') || line.match(/^\d+\./)) {
                const content = line.replace(/^[-\d\.]\s*/, '').replace(/^[🤖💰📉📢🛠️📈💻🔧💡]\s*/, '').trim();
                if (content && hotTopics.length < 3) {
                    hotTopics.push(content);
                }
            }
        } else if (currentSection === 'tools' && line.trim()) {
            if (line.includes('Claude') || line.includes('Cursor') || line.includes('GPT') || line.includes('Gemini')) {
                toolsInfo.push(line.trim());
            }
        } else if (currentSection === 'practice' && line.trim()) {
            if (line.includes('方法') || line.includes('实践') || line.includes('经验')) {
                practiceInfo.push(line.trim());
            }
        } else if (currentSection === 'price' && line.trim()) {
            if (line.match(/\d+[美元元\$]/) || line.includes('订阅') || line.includes('价格')) {
                priceInfo.push(line.trim());
            }
        } else if (currentSection === 'risk' && line.trim()) {
            if (line.includes('风险') || line.includes('注意') || line.includes('警告')) {
                riskInfo.push(line.trim());
            }
        }
    }
    
    // 填充今日热点
    if (hotTopics.length > 0) {
        data.sections['今日热点 TOP 3'].parsed = hotTopics.slice(0, 3).map((topic, index) => ({
            title: extractTitle(topic),
            content: topic,
            source: null
        }));
        data.sections['今日热点 TOP 3'].raw = hotTopics.join('\n');
    }
    
    // 填充工具动态
    if (toolsInfo.length > 0) {
        data.sections['工具动态'].parsed = [{
            type: 'topic',
            title: 'AI工具动态',
            items: toolsInfo.slice(0, 5),
            source: null
        }];
        data.sections['工具动态'].raw = toolsInfo.join('\n');
    }
    
    // 填充实战经验
    if (practiceInfo.length > 0) {
        data.sections['实战经验'].parsed = practiceInfo.slice(0, 3).map(item => ({
            title: extractTitle(item),
            content: item,
            source: null
        }));
        data.sections['实战经验'].raw = practiceInfo.join('\n');
    }
    
    // 填充价格情报站
    if (priceInfo.length > 0) {
        data.sections['价格情报站'].parsed = priceInfo.slice(0, 3).map(item => ({
            title: '价格信息',
            content: item,
            source: null
        }));
        data.sections['价格情报站'].raw = priceInfo.join('\n');
    }
    
    // 填充风险提醒
    if (riskInfo.length > 0) {
        data.sections['风险提醒'].parsed = [{
            title: '风险提醒',
            content: riskInfo.join(' '),
            type: 'warning',
            source: null
        }];
        data.sections['风险提醒'].raw = riskInfo.join('\n');
    }
    
    // 如果没有热点，从整体内容提取
    if (data.sections['今日热点 TOP 3'].parsed.length === 0) {
        const importantLines = lines.filter(line => 
            line.includes('重要') || line.includes('核心') || line.includes('关键') || 
            line.startsWith('1.') || line.startsWith('2.') || line.startsWith('3.')
        ).slice(0, 3);
        
        if (importantLines.length > 0) {
            data.sections['今日热点 TOP 3'].parsed = importantLines.map(line => ({
                title: extractTitle(line),
                content: line.substring(0, 200),
                source: null
            }));
        }
    }
}

// 提取标题
function extractTitle(text) {
    // 移除emoji和特殊字符
    let title = text.replace(/[🤖💰📉📢🛠️📈💻🔧💡🔥]/g, '').trim();
    // 提取第一个冒号或句号前的内容
    const colonIndex = title.indexOf('：');
    const periodIndex = title.indexOf('。');
    
    if (colonIndex > 0 && colonIndex < 50) {
        title = title.substring(0, colonIndex);
    } else if (periodIndex > 0 && periodIndex < 50) {
        title = title.substring(0, periodIndex);
    } else {
        title = title.substring(0, 50);
    }
    
    return title.trim() || '要点';
}

// 生成summary和highlights
function generateSummaryAndHighlights(data) {
    const summaryParts = [];
    const highlights = [];
    
    // 从今日热点提取
    if (data.sections['今日热点 TOP 3'].parsed.length > 0) {
        data.sections['今日热点 TOP 3'].parsed.forEach((item, index) => {
            if (index === 0) {
                summaryParts.push(item.content.substring(0, 100));
            }
            if (index < 3) {
                highlights.push(`🔥 ${item.title.substring(0, 30)}`);
            }
        });
    }
    
    // 从工具动态提取
    if (data.sections['工具动态'].parsed.length > 0 && data.sections['工具动态'].parsed[0].items) {
        const firstTool = data.sections['工具动态'].parsed[0].items[0];
        if (firstTool) {
            summaryParts.push(firstTool.substring(0, 80));
            if (highlights.length < 3) {
                highlights.push(`🛠 ${extractTitle(firstTool).substring(0, 30)}`);
            }
        }
    }
    
    // 从实战经验补充
    if (data.sections['实战经验'].parsed.length > 0 && highlights.length < 3) {
        highlights.push(`💡 ${data.sections['实战经验'].parsed[0].title.substring(0, 30)}`);
    }
    
    data.summary = summaryParts.join(' | ').substring(0, 200) || `${data.date} AI工具讨论与实践分享`;
    data.highlights = highlights.length > 0 ? highlights.slice(0, 3) : [
        `📅 ${data.date} 日报`,
        '🤖 AI工具讨论',
        '💡 实践分享'
    ];
    
    // 设置description
    data.description = data.summary;
}

// 执行修复
fixJuneJulyData();