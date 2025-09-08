const fs = require('fs');
const path = require('path');

// 处理单个日期的markdown文件
function parseSingleDate(dateStr, customParser = null) {
    console.log(`\n📄 处理 ${dateStr}...`);
    
    // 文件路径
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', `${dateStr}.md`);
    const jsonPath = path.join(__dirname, '..', 'data', `${dateStr}.json`);
    
    // 检查markdown文件是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log(`❌ 未找到文件: ${markdownPath}`);
        return false;
    }
    
    // 备份原有JSON文件
    if (fs.existsSync(jsonPath)) {
        const backupPath = jsonPath + '.backup-custom-parse';
        if (!fs.existsSync(backupPath)) {
            fs.copyFileSync(jsonPath, backupPath);
            console.log(`📦 已备份原文件`);
        }
    }
    
    // 读取markdown内容
    const markdownContent = fs.readFileSync(markdownPath, 'utf8');
    console.log(`📖 读取了 ${markdownContent.length} 字符`);
    
    // 创建基础数据结构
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
    
    // 使用自定义解析器或默认解析器
    if (customParser) {
        customParser(markdownContent, jsonData);
    } else {
        defaultParser(markdownContent, jsonData);
    }
    
    // 生成summary和highlights
    generateSummaryAndHighlights(jsonData);
    
    // 设置description
    jsonData.description = jsonData.summary;
    
    // 保存JSON文件
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    
    // 统计填充的板块
    let filledSections = 0;
    for (const section of Object.values(jsonData.sections)) {
        if (section.parsed && section.parsed.length > 0) {
            filledSections++;
        }
    }
    
    console.log(`✅ 完成！填充了 ${filledSections}/8 个板块`);
    return true;
}

// 默认解析器（通用）
function defaultParser(content, data) {
    const lines = content.split('\n');
    
    // 尝试从内容中提取信息
    for (const line of lines) {
        // 简单的关键词匹配
        if (line.includes('热点') || line.includes('要点')) {
            // 添加到今日热点
            if (data.sections['今日热点 TOP 3'].parsed.length < 3) {
                data.sections['今日热点 TOP 3'].parsed.push({
                    title: '热点',
                    content: line.substring(0, 200),
                    source: null
                });
            }
        }
    }
}

// 为2025-05-23特制的解析器
function parse20250523(content, data) {
    // 提取开头的总结作为description
    const firstPara = content.split('\n')[0];
    data.description = firstPara.substring(0, 200);
    
    // 解析【高价值信息梳理】部分
    const sections = content.split(/【.*?】/);
    
    // 处理工具动态
    const toolsMatch = content.match(/工具选择与使用心得：[\s\S]*?(?=\n【|$)/);
    if (toolsMatch) {
        const toolsContent = toolsMatch[0];
        
        // 提取Cursor相关
        const cursorMatch = toolsContent.match(/Cursor：[\s\S]*?(?=\n    -|$)/);
        if (cursorMatch) {
            data.sections['工具动态'].parsed.push({
                type: 'topic',
                title: 'Cursor使用动态',
                items: [
                    'Claude 4.0已在Cursor中可用',
                    'Claude 4.0 Sonnet消耗积分较少（0.75x）',
                    '可用于全自动化产品流程测试',
                    '学生优惠和年费渠道：闲鱼等平台'
                ],
                source: null
            });
        }
        
        // 提取Dia浏览器相关
        const diaMatch = toolsContent.match(/Dia浏览器：[\s\S]*?(?=\n    -|$)/);
        if (diaMatch) {
            data.sections['工具动态'].parsed.push({
                type: 'topic',
                title: 'Dia浏览器',
                items: [
                    '成为焦点工具，用于网站分析',
                    '需要Mac M系列芯片和较新macOS',
                    '可用海外EDU邮箱直接注册',
                    '社群内大量分享邀请码'
                ],
                source: null
            });
        }
    }
    
    // 处理今日热点
    data.sections['今日热点 TOP 3'].parsed = [
        {
            title: 'AI编程交流群开营',
            content: '5月23日为AI编程交流群的开营预热与破冰日，两大群组气氛活跃，社群管理员及助教团队正式亮相。',
            source: null
        },
        {
            title: 'Claude 4.0发布应用',
            content: 'Claude 4.0已在Cursor中可用，Sonnet版本消耗积分较少（0.75x），有学员已开始用于全自动化产品流程测试。',
            source: null
        },
        {
            title: 'Dia浏览器成焦点',
            content: 'Dia浏览器成为本日焦点工具，用于网站分析效率高，但对Mac M系列芯片有要求，大量学员求邀请码。',
            source: null
        }
    ];
    
    // 处理实战经验
    const practiceMatch = content.match(/【学员项目进展与分享】[\s\S]*?(?=\n【|$)/);
    if (practiceMatch) {
        data.sections['实战经验'].parsed.push({
            title: '自动化产品流程测试',
            content: 'Super黄使用Claude 4跑全自动化产品流程（测试阶段）',
            source: null
        });
        data.sections['实战经验'].parsed.push({
            title: 'YouTube分析网站',
            content: 'A梦制作了YouTube分析网站，与刘小排老师交流项目经验',
            source: null
        });
    }
    
    // 处理实用资源
    const resourceMatch = content.match(/重要资源分享：[\s\S]*?(?=\n【|$)/);
    if (resourceMatch) {
        const resources = resourceMatch[0].split('\n').filter(line => line.includes('http'));
        resources.slice(0, 3).forEach(resource => {
            const match = resource.match(/(.+?)：.*?(https?:\/\/[^\s)]+)/);
            if (match) {
                data.sections['实用资源'].parsed.push({
                    title: match[1].replace(/.*\(/, '').replace(/,.*/, '').trim(),
                    content: match[2],
                    source: null
                });
            }
        });
    }
    
    // 处理常见问题
    const qaMatch = content.match(/【常见问题与挑战】[\s\S]*?(?=\n【|$)/);
    if (qaMatch) {
        data.sections['热门问答'].parsed.push({
            question: '如何注册海外服务账号？',
            answer: 'Google、X、Claude等海外服务账号注册需要纯净的网络环境和对应地区的手机号，可使用Yeka.ai获取海外手机号，或通过Apple ID等方式注册。',
            source: null
        });
        data.sections['热门问答'].parsed.push({
            question: 'Windows用户如何使用Dia浏览器？',
            answer: 'Dia浏览器对Mac M系列芯片有要求，Windows用户需要寻找替代方案，社群正在讨论相关解决方案。',
            source: null
        });
    }
    
    // 处理风险提醒
    data.sections['风险提醒'].parsed.push({
        title: '账号安全提醒',
        content: 'Claude等海外服务易封号，需要使用纯净IP和对应地区的支付方式。建议使用镜像服务或在Cursor内调用，避免直接注册官方账号。',
        type: 'warning',
        source: null
    });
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
                highlights.push(`🔥 ${item.title}`);
            }
        });
    }
    
    // 从工具动态提取
    if (data.sections['工具动态'].parsed.length > 0 && highlights.length < 3) {
        const tools = data.sections['工具动态'].parsed[0];
        if (tools.title) {
            highlights.push(`🛠 ${tools.title}`);
        }
    }
    
    // 从实战经验补充
    if (data.sections['实战经验'].parsed.length > 0 && highlights.length < 3) {
        const practice = data.sections['实战经验'].parsed[0];
        if (practice.title) {
            highlights.push(`💡 ${practice.title}`);
        }
    }
    
    data.summary = summaryParts.join(' | ').substring(0, 200) || data.description || `${data.date} 日报内容`;
    data.highlights = highlights.length > 0 ? highlights.slice(0, 3) : [
        `📅 ${data.date} 日报`,
        '🤖 AI工具动态',
        '💡 实战分享'
    ];
}

// 导出函数供外部使用
module.exports = {
    parseSingleDate,
    parse20250523,
    generateSummaryAndHighlights
};

// 如果直接运行此脚本
if (require.main === module) {
    // 示例：处理2025-05-23
    const dateToProcess = process.argv[2] || '2025-05-23';
    
    // 根据日期选择对应的解析器
    const parsers = {
        '2025-05-23': parse20250523,
        // 后续可以添加更多日期的特定解析器
        // '2025-05-24': parse20250524,
    };
    
    const parser = parsers[dateToProcess] || null;
    parseSingleDate(dateToProcess, parser);
}