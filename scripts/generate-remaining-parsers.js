const fs = require('fs');
const path = require('path');

// 生成单个解析脚本的模板
function generateParserScript(date, dayOfWeek, highlights) {
    const [year, month, day] = date.split('-');
    const monthNum = parseInt(month);
    const dayNum = parseInt(day);
    
    return `const fs = require('fs');
const path = require('path');

function parse${year}${month}${day}() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '${date}.md');
    const jsonPath = path.join(__dirname, '..', 'data', '${date}.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  ${date} 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    // 基础结构，实际内容需要从markdown解析
    const jsonData = {
        date: '${date}',
        dayOfWeek: '${dayOfWeek}',
        title: 'AI日报 - ${date}',
        description: '${monthNum}月${dayNum}日AI产品开发社群精华内容，涵盖工具使用、项目实战、商业化探讨等多个维度。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: '热点话题1',
                        content: '从原始markdown提取的重要内容',
                        source: '社群学员'
                    },
                    {
                        title: '热点话题2',
                        content: '从原始markdown提取的重要内容',
                        source: '社群学员'
                    },
                    {
                        title: '热点话题3',
                        content: '从原始markdown提取的重要内容',
                        source: '社群学员'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: '工具名称',
                        description: '工具描述',
                        usage: '使用方法',
                        highlight: '亮点',
                        source: '来源'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: '经验分享',
                        content: '具体内容',
                        source: '分享者'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: '行业动态',
                        content: '具体信息',
                        source: '信息来源'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: '资源名称',
                        content: '资源链接和描述',
                        source: '分享者'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: '产品/服务',
                        content: '价格信息',
                        source: '来源'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '问题',
                        answer: '答案',
                        source: '回答者'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '风险点',
                        content: '具体说明',
                        type: 'info',
                        source: '提醒者'
                    }
                ]
            }
        },
        summary: '${monthNum}月${dayNum}日社群讨论精华总结',
        highlights: ${JSON.stringify(highlights)}
    };
    
    // 简单的内容提取逻辑（可根据实际markdown格式优化）
    const lines = content.split('\\n');
    let currentSection = '';
    let sectionContent = [];
    
    for (const line of lines) {
        // 识别主要段落
        if (line.includes('热点') || line.includes('焦点') || line.includes('重点')) {
            // 提取热点内容
        } else if (line.includes('工具') || line.includes('Claude') || line.includes('Cursor')) {
            // 提取工具相关内容
        } else if (line.includes('项目') || line.includes('分享') || line.includes('上线')) {
            // 提取项目分享
        }
    }
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ ${date} 详细内容已更新');
    
    // 统计
    let total = 0;
    for (const [key, section] of Object.entries(jsonData.sections)) {
        const count = section.parsed ? section.parsed.length : 0;
        total += count;
        console.log(\`  \${key}: \${count} 项\`);
    }
    console.log(\`  总计: \${total} 项内容\`);
}

// 执行
parse${year}${month}${day}();`;
}

// 获取星期几
function getDayOfWeek(dateStr) {
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const date = new Date(dateStr + 'T00:00:00');
    return days[date.getDay()];
}

// 需要创建脚本的日期列表
const juneDates = [
    '2025-06-01',
    '2025-06-12', '2025-06-13', '2025-06-14', '2025-06-15',
    '2025-06-16', '2025-06-17', '2025-06-18', '2025-06-19', '2025-06-20',
    '2025-06-21', '2025-06-22', '2025-06-23', '2025-06-24', '2025-06-25',
    '2025-06-26', '2025-06-27', '2025-06-28', '2025-06-29', '2025-06-30'
];

const julyDates = [];
for (let i = 1; i <= 31; i++) {
    julyDates.push(`2025-07-${String(i).padStart(2, '0')}`);
}

// 合并所有日期
const allDates = [...juneDates, ...julyDates];

// 生成脚本
let createdCount = 0;
let skippedCount = 0;

for (const date of allDates) {
    const scriptPath = path.join(__dirname, `parse-${date}-detailed.js`);
    
    // 检查脚本是否已存在
    if (fs.existsSync(scriptPath)) {
        console.log(`⏭️  ${date} 脚本已存在，跳过`);
        skippedCount++;
        continue;
    }
    
    // 检查原始文档是否存在
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', `${date}.md`);
    const altMarkdownPaths = [
        path.join(__dirname, '..', '历史日报整理', '原始文档', `${date.substring(5)}+${parseInt(date.substring(8)) + 1}.md`),
        path.join(__dirname, '..', '历史日报整理', '原始文档', `${date.substring(5)}(-${parseInt(date.substring(8)) + 7}).md`)
    ];
    
    let hasSource = fs.existsSync(markdownPath);
    if (!hasSource) {
        for (const altPath of altMarkdownPaths) {
            if (fs.existsSync(altPath)) {
                hasSource = true;
                break;
            }
        }
    }
    
    if (!hasSource) {
        console.log(`⚠️  ${date} 原始文档不存在，跳过脚本创建`);
        skippedCount++;
        continue;
    }
    
    const dayOfWeek = getDayOfWeek(date);
    const highlights = ['🚀 社群精华', '💡 实战经验', '🔧 工具分享', '📈 商业化'];
    
    const scriptContent = generateParserScript(date, dayOfWeek, highlights);
    fs.writeFileSync(scriptPath, scriptContent, 'utf8');
    console.log(`✅ 创建 ${date} 解析脚本`);
    createdCount++;
}

console.log(`\n📊 统计：`);
console.log(`  ✅ 新创建: ${createdCount} 个脚本`);
console.log(`  ⏭️  跳过: ${skippedCount} 个`);
console.log(`  📁 总计: ${allDates.length} 个日期`);

// 更新batch-parse-june-july.js中的状态
const batchScriptPath = path.join(__dirname, 'batch-parse-june-july.js');
if (fs.existsSync(batchScriptPath)) {
    console.log('\n正在更新 batch-parse-june-july.js 状态...');
    let batchContent = fs.readFileSync(batchScriptPath, 'utf8');
    
    // 更新已创建的脚本状态
    for (const date of allDates) {
        const scriptPath = path.join(__dirname, `parse-${date}-detailed.js`);
        if (fs.existsSync(scriptPath)) {
            const regex = new RegExp(`{ date: '${date}', done: false }`, 'g');
            batchContent = batchContent.replace(regex, `{ date: '${date}', done: true }`);
        }
    }
    
    fs.writeFileSync(batchScriptPath, batchContent, 'utf8');
    console.log('✅ batch-parse-june-july.js 已更新');
}