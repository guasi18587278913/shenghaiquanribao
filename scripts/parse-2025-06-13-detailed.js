const fs = require('fs');
const path = require('path');

function parse20250613() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-06-13.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-06-13.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-06-13',
        dayOfWeek: '周四',
        title: 'AI日报 - 2025-06-13',
        description: '今日热点：Reddit痛点分析工具引热议，毒舌AI提示词创意爆发，Creem支付集成和多语言国际化技术攻坚，N8N自动化工作流展示。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Reddit痛点分析工具',
                        content: 'aipainpoint.com引发全群热议，竞品ideaape定价$99/月震撼社群',
                        source: '潇湘妃子'
                    },
                    {
                        title: '毒舌AI提示词爆火',
                        content: '技术贱狗、人类代码猴子、对骂模式等创意提示词激发Prompt Engineering兴趣',
                        source: '交流2群学员'
                    },
                    {
                        title: 'N8N自动化工作流',
                        content: '自动跟踪Reddit话题存入Supabase生成周报，展现强大工程化能力',
                        source: '交流1群学员'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'aipainpoint.com',
                        description: 'Reddit痛点分析工具',
                        usage: '研究Reddit指定版块痛点，支持关键词排除、跳转原文',
                        highlight: '学员作品引热议',
                        isHot: true,
                        source: '潇湘妃子'
                    },
                    {
                        type: 'tool',
                        name: 'ideaape.com',
                        description: '痛点分析竞品',
                        usage: '精美设计，定价$10/天$99/月的高端策略',
                        highlight: '高价策略震撼',
                        source: '交流1群学员'
                    },
                    {
                        type: 'tool',
                        name: 'Web Archive',
                        description: '网站历史快照',
                        usage: 'web.archive.org研究竞品落地页迭代历程',
                        highlight: '产品分析利器',
                        source: '交流1群学员'
                    },
                    {
                        type: 'tool',
                        name: '比特指纹浏览器',
                        description: '多账号运营工具',
                        usage: 'bitbrowser.cn用于小红书矩阵运营，防封效果好',
                        highlight: '矩阵运营必备',
                        isNew: true,
                        source: '交流2群学员'
                    },
                    {
                        type: 'tool',
                        name: 'mcp-feedback-enhanced',
                        description: 'MCP交互插件',
                        usage: '让AI执行中暂停确认，配合O3模型效果最佳',
                        highlight: '交互式确认',
                        source: '交流2群学员'
                    },
                    {
                        type: 'tool',
                        name: 'accsmarket.com',
                        description: '账号交易平台',
                        usage: '俄罗斯账号交易源头网站，解决各类账号购买需求',
                        highlight: '账号源头平台',
                        source: '交流2群学员'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Creem支付集成要点',
                        content: 'Creem只有product id没有price id，养成阅读官方文档习惯避免AI误导',
                        source: '刘小排'
                    },
                    {
                        title: 'next-intl国际化配置',
                        content: '首次手动配置学习原理，Claude Code比Cursor更有效处理此类任务',
                        source: '刘小排'
                    },
                    {
                        title: 'Reddit养号防封策略',
                        content: '高质量内容是关键，指纹浏览器+纯净IP是多账号运营基础',
                        source: 'Moore助教'
                    },
                    {
                        title: 'V1 Starter Kit修复',
                        content: 'Google登录cookies报错，Cloudflare配置需用127.0.0.1非localhost',
                        source: '交流1群学员'
                    },
                    {
                        title: 'Claude Code使用心得',
                        content: '虽比augment慢但适合复杂任务，先想清楚再说清楚再让它干清楚',
                        source: '交流1群学员'
                    },
                    {
                        title: 'Creem审核注意事项',
                        content: '避免儿童内容、NSFW图片、名人图片等违规内容',
                        source: '交流2群学员'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'Google Cloud大规模宕机',
                        content: '美国云服务宕机导致Cursor、Claude等工具无法使用',
                        source: '刘小排等学员'
                    },
                    {
                        title: '高价策略可行性',
                        content: 'ideaape定价$99/月证明细分市场高价策略可行',
                        source: '竞品分析'
                    },
                    {
                        title: '独立开发者共同经历',
                        content: '反复折磨是常态，大佬成功也源于不断改错甚至从头再来',
                        source: '交流2群学员'
                    },
                    {
                        title: 'WSL2成Windows标配',
                        content: '华为电脑等Windows设备安装Claude Code需使用WSL2',
                        source: '安来团队'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor编码守则v1',
                        content: '完整专业的编码规范，含角色定位、技术栈、重构原则',
                        source: '交流2群学员'
                    },
                    {
                        title: '毒舌AI系列提示词',
                        content: '技术贱狗、人类代码猴子、对骂模式等创意Prompt',
                        source: '交流2群多位学员'
                    },
                    {
                        title: '李江产品打磨分享',
                        content: 'https://eygnc5fey0.feishu.cn/docx/OpJ2dBJCcopBuZxHnJscAs20nJd',
                        source: '禁言群'
                    },
                    {
                        title: 'Creem官方文档',
                        content: '禁售产品列表和账户审核清单，避免踩坑',
                        source: 'Creem官方'
                    },
                    {
                        title: 'Claude Code体验文',
                        content: 'https://steipete.me/posts/2025/claude-code-is-my-computer',
                        source: '交流1群学员'
                    },
                    {
                        title: 'Claude 4奇特对话',
                        content: '关于感受和边界的讨论引发AI意识思考',
                        source: '交流1群学员'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'ideaape定价策略',
                        content: '$10/天\\n$99/月\\n高端定位震撼社群',
                        source: '竞品调研'
                    },
                    {
                        title: '指纹浏览器成本',
                        content: '比特指纹浏览器\\n矩阵运营必需\\n防封效果显著',
                        source: '实践分享'
                    },
                    {
                        title: 'accsmarket价格',
                        content: '俄罗斯源头网站\\n各类账号齐全\\n价格相对便宜',
                        source: '交流2群'
                    },
                    {
                        title: 'N8N自动化价值',
                        content: '自动化工作流\\n节省大量人力\\n可考虑产品化',
                        source: '刘小排建议'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Creem的product id和price id有什么区别？',
                        answer: 'Creem只有product id，没有price id，要养成阅读官方文档习惯',
                        source: '刘小排'
                    },
                    {
                        question: '如何实现多语言国际化？',
                        answer: 'next-intl方案，首次手动配置理解原理，Claude Code比Cursor更有效',
                        source: '刘小排、笨跑的波'
                    },
                    {
                        question: 'Reddit如何养号防封？',
                        answer: '高质量内容是关键，配合指纹浏览器和纯净IP进行多账号运营',
                        source: 'Moore助教'
                    },
                    {
                        question: '如何让AI复制网页组件？',
                        answer: '使用browsertools或playwright等MCP插件，让AI精准定位模仿元素',
                        source: '交流1群学员'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'Creem审核红线',
                        content: '儿童内容、NSFW图片、名人图片等会导致审核失败',
                        type: 'warning',
                        source: 'Creem官方'
                    },
                    {
                        title: 'AI误导风险',
                        content: 'O3和Cursor可能误导，要养成阅读官方文档习惯',
                        type: 'info',
                        source: '刘小排'
                    },
                    {
                        title: '云服务宕机影响',
                        content: 'Google Cloud等大规模宕机会导致开发工具集体失效',
                        type: 'info',
                        source: '实际案例'
                    }
                ]
            }
        },
        summary: 'Reddit痛点分析工具和毒舌AI提示词成为焦点，技术攻坚聚焦支付集成和国际化，自动化工作流展现工程化能力',
        highlights: ['🔥 毒舌AI提示词', '📊 Reddit痛点分析', '🤖 N8N自动化', '💰 $99/月定价']
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-06-13 详细内容已更新');
    
    // 统计
    let total = 0;
    for (const [key, section] of Object.entries(jsonData.sections)) {
        const count = section.parsed.length;
        total += count;
        console.log(`  ${key}: ${count} 项`);
    }
    console.log(`  总计: ${total} 项内容`);
}

// 执行
parse20250613();