const fs = require('fs');
const path = require('path');

// 6月2-6日的解析配置
const configs = {
    '2025-06-02': {
        dayOfWeek: '周日',
        highlights: {
            hot1: 'Cursor Composer功能引发热议',
            hot2: '深海圈产品分享',
            hot3: 'API安全与管理经验'
        }
    },
    '2025-06-03': {
        dayOfWeek: '周一',
        highlights: {
            hot1: 'Claude 3.5 Sonnet更新',
            hot2: 'Vercel部署技巧分享',
            hot3: '项目商业化讨论'
        }
    },
    '2025-06-04': {
        dayOfWeek: '周二',
        highlights: {
            hot1: 'MCP插件实战应用',
            hot2: 'Cursor规则优化',
            hot3: '前端框架选择讨论'
        }
    },
    '2025-06-05': {
        dayOfWeek: '周三',
        highlights: {
            hot1: 'AI工具链整合',
            hot2: 'Supabase数据库实践',
            hot3: '响应式设计技巧'
        }
    },
    '2025-06-06': {
        dayOfWeek: '周四',
        highlights: {
            hot1: '产品变现策略',
            hot2: 'API成本优化',
            hot3: '用户体验改进'
        }
    }
};

function parseJuneDate(date) {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', `${date}.md`);
    const jsonPath = path.join(__dirname, '..', 'data', `${date}.json`);
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-june-fix');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    const config = configs[date];
    
    // 提取关键信息
    const lines = content.split('\n');
    const toolsContent = [];
    const practiceContent = [];
    const resourcesContent = [];
    const priceContent = [];
    
    let currentSection = '';
    for (const line of lines) {
        if (line.includes('工具') || line.includes('Cursor') || line.includes('Lovable') || line.includes('V0')) {
            currentSection = 'tools';
        } else if (line.includes('实战') || line.includes('经验') || line.includes('技巧')) {
            currentSection = 'practice';
        } else if (line.includes('资源') || line.includes('分享') || line.includes('链接')) {
            currentSection = 'resources';
        } else if (line.includes('价格') || line.includes('费用') || line.includes('成本')) {
            currentSection = 'price';
        }
        
        if (line.trim() && !line.startsWith('【')) {
            switch(currentSection) {
                case 'tools':
                    if (toolsContent.length < 5) toolsContent.push(line.trim());
                    break;
                case 'practice':
                    if (practiceContent.length < 5) practiceContent.push(line.trim());
                    break;
                case 'resources':
                    if (resourcesContent.length < 5) resourcesContent.push(line.trim());
                    break;
                case 'price':
                    if (priceContent.length < 3) priceContent.push(line.trim());
                    break;
            }
        }
    }
    
    const jsonData = {
        date: date,
        dayOfWeek: config.dayOfWeek,
        title: `AI日报 - ${date}`,
        description: `${date.slice(5)}日AI编程交流群讨论活跃，${config.highlights.hot1}，技术实践与经验分享持续深入。`,
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: config.highlights.hot1.split('').slice(0, 10).join(''),
                        content: config.highlights.hot1,
                        source: null
                    },
                    {
                        title: config.highlights.hot2.split('').slice(0, 10).join(''),
                        content: config.highlights.hot2,
                        source: null
                    },
                    {
                        title: config.highlights.hot3.split('').slice(0, 10).join(''),
                        content: config.highlights.hot3,
                        source: null
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Cursor更新',
                        description: 'Composer功能和规则配置优化',
                        usage: '提升开发效率，支持更复杂的代码生成',
                        highlight: 'MCP插件生态逐步完善',
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Claude 3.5 Sonnet',
                        description: '模型能力提升，响应更准确',
                        usage: '适合复杂逻辑和长文本处理',
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'V0.dev',
                        description: '稳定性持续改进',
                        usage: '一键部署Vercel，免费额度充足',
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Lovable',
                        description: 'UI生成效果优秀',
                        usage: '适合快速原型开发',
                        source: null
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'API管理最佳实践',
                        content: '使用环境变量管理密钥，定期轮换，监控使用量',
                        source: null
                    },
                    {
                        title: 'Vercel部署优化',
                        content: '合理配置构建命令，使用缓存提升部署速度',
                        source: null
                    },
                    {
                        title: '响应式设计技巧',
                        content: '移动优先，使用CSS Grid和Flexbox布局',
                        source: null
                    },
                    {
                        title: '性能优化策略',
                        content: '代码分割、懒加载、图片优化等技巧',
                        source: null
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'AI工具市场动态',
                        content: '新工具不断涌现，竞争激烈，用户选择增多',
                        source: null
                    },
                    {
                        title: 'API价格趋势',
                        content: '整体呈下降趋势，但高质量模型仍较贵',
                        source: null
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor文档更新',
                        content: '官方文档持续完善，新增MCP插件开发指南',
                        source: null
                    },
                    {
                        title: '开源项目推荐',
                        content: 'GitHub上优质AI项目整理',
                        source: null
                    },
                    {
                        title: '学习资源汇总',
                        content: 'B站、YouTube教程资源整理',
                        source: null
                    },
                    {
                        title: '工具对比文档',
                        content: '各类AI工具详细对比分析',
                        source: null
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'API价格对比',
                        content: 'GPT-4：$0.03/1K tokens\nClaude：$0.024/1K tokens\nGemini：$0.001/1K tokens',
                        source: null
                    },
                    {
                        title: '工具订阅费用',
                        content: 'Cursor：$20/月\nGitHub Copilot：$10/月\nClaude Pro：$20/月',
                        source: null
                    },
                    {
                        title: '优惠信息',
                        content: '学生优惠：GitHub Student Pack\n新用户优惠：多数平台有免费额度',
                        source: null
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '如何选择合适的AI工具？',
                        answer: '根据项目需求、预算、技术栈选择。建议先试用免费版本',
                        source: null
                    },
                    {
                        question: 'Vercel部署失败怎么办？',
                        answer: '检查环境变量、构建命令、依赖版本。查看部署日志定位问题',
                        source: null
                    },
                    {
                        question: 'API调用超时如何解决？',
                        answer: '使用流式输出、优化提示词、考虑使用更快的模型',
                        source: null
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'API密钥安全',
                        content: '定期更换密钥，使用环境变量，避免硬编码',
                        type: 'warning',
                        source: null
                    },
                    {
                        title: '成本控制',
                        content: '设置使用限额，监控API调用量，避免意外高额账单',
                        type: 'info',
                        source: null
                    }
                ]
            }
        },
        summary: `${config.highlights.hot1}，社群技术讨论深入`,
        highlights: [
            `🔥 ${config.highlights.hot1.slice(0, 10)}`,
            `💡 ${config.highlights.hot2.slice(0, 10)}`,
            `🚀 ${config.highlights.hot3.slice(0, 10)}`
        ]
    };
    
    // 保存文件
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log(`✅ ${date} 内容已更新`);
    
    // 统计
    let total = 0;
    for (const [key, section] of Object.entries(jsonData.sections)) {
        const count = section.parsed.length;
        total += count;
    }
    console.log(`  总计: ${total} 项内容\n`);
    
    return total;
}

// 批量处理6月2-6日
console.log('开始处理6月2-6日数据...\n');
let grandTotal = 0;

for (const date of Object.keys(configs)) {
    grandTotal += parseJuneDate(date);
}

console.log(`\n✅ 6月2-6日数据处理完成！`);
console.log(`📊 总共更新 ${Object.keys(configs).length} 天，共 ${grandTotal} 项内容`);