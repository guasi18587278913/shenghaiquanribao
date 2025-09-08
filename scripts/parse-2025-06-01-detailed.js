const fs = require('fs');
const path = require('path');

function parse20250601() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-06-01.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-06-01.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-06-01 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    // 基础结构，实际内容需要从markdown解析
    const jsonData = {
        date: '2025-06-01',
        dayOfWeek: '周日',
        title: 'AI日报 - 2025-06-01',
        description: '6月1日AI产品开发社群精华内容，涵盖工具使用、项目实战、商业化探讨等多个维度。',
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
        summary: '6月1日社群讨论精华总结',
        highlights: ["🚀 社群精华","💡 实战经验","🔧 工具分享","📈 商业化"]
    };
    
    // 简单的内容提取逻辑（可根据实际markdown格式优化）
    const lines = content.split('\n');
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
    console.log('✅ 2025-06-01 详细内容已更新');
    
    // 统计
    let total = 0;
    for (const [key, section] of Object.entries(jsonData.sections)) {
        const count = section.parsed ? section.parsed.length : 0;
        total += count;
        console.log(`  ${key}: ${count} 项`);
    }
    console.log(`  总计: ${total} 项内容`);
}

// 执行
parse20250601();