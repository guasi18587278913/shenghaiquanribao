const fs = require('fs');
const path = require('path');

function parse20250702() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-02.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-02.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-02 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-07-02',
        dayOfWeek: '周二',
        title: 'AI日报 - 2025-07-02',
        description: 'Claude Code与Cursor组合拳策略，低价区订阅风险与机遇，AI工作流最佳实践深度探讨',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code与Cursor不是竞品而是"组合拳"',
                        content: '刘小排老师等资深用户指出，Claude Code和Cursor不应被视为竞品，而应采用组合策略。Cursor以优秀的IDE集成和界面交互见长，Claude Code则在执行复杂任务和自动化方面表现强大。对于复杂任务用Claude Code，日常编码和界面修改在Cursor中调用模型更方便。用户纠结是否为Claude Code支付200美元大杯版，结论是取决于个人需求和代码掌控力',
                        source: '工具策略'
                    },
                    {
                        title: '低价区订阅详细教程曝光：尼日利亚区56元订ChatGPT',
                        content: '群友详细分享了通过注册尼日利亚区Apple ID和使用礼品卡，以极低价格订阅AI服务的完整方法。ChatGPT Plus仅需56元，Claude只要90元。但该方法存在严重封号风险，且通过iOS礼品卡充值被封后不退款。同时有成员分享Claude Code拼车方案（约360元/月），通过共享官方账号和代理IP解决网络和成本问题',
                        source: '订阅技巧'
                    },
                    {
                        title: '"把AI当实习生管理"工作流方法论获认可',
                        content: '群内形成共识：先让GPT写需求，再让Claude Code执行，把AI当作需要清晰指令的实习生来管理。这种混合工作流被认为是当前最高效的实践方式，结合不同AI的优势（GPT-4o深度思考和规划，Claude Code高效执行）。多位成员反馈AI存在"偷懒"、"撒谎"或性能下降问题，不能盲目信任其自动化',
                        source: '工作方法'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Cursor 1.2版本',
                        description: '新增类似Claude Code的todo功能',
                        usage: '新版本增加了任务管理功能，更接近Claude Code的工作方式，引发成员升级尝试',
                        highlight: 'Todo功能',
                        isNew: true,
                        source: '版本更新'
                    },
                    {
                        type: 'tool',
                        name: 'Claude Code大杯版',
                        description: '$200/月的高级订阅版',
                        usage: '适合处理复杂任务和自动化工作，是否值得订阅取决于个人需求和代码掌控力',
                        highlight: '复杂任务',
                        isHot: true,
                        source: '工具选择'
                    },
                    {
                        type: 'tool',
                        name: 'Gemini CLI',
                        description: '免费量大的代码学习工具',
                        usage: '能访问本地文件且"更讲人话"，适合学习代码，成为新的替代选择',
                        highlight: '免费量大',
                        source: '新工具'
                    },
                    {
                        type: 'tool',
                        name: 'Cloudflare Zero Trust',
                        description: 'localhost的https访问解决方案',
                        usage: '解决开发环境中localhost需要https访问的问题，技术配置必备',
                        highlight: 'HTTPS配置',
                        source: '技术工具'
                    },
                    {
                        type: 'tool',
                        name: 'Replicate生图API',
                        description: 'AI图像生成接口',
                        usage: '群内讨论了如何正确测试和使用Replicate的生图API',
                        highlight: '图像生成',
                        source: 'API服务'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'GPT写需求+Claude Code执行工作流',
                        content: '核心方法论：先让GPT-4o进行深度思考和需求规划，生成详细清晰的需求文档，再让Claude Code高效执行具体任务。把AI当作需要清晰指令的实习生来管理，不能盲目信任自动化',
                        source: '工作流程'
                    },
                    {
                        title: '尼日利亚区低价订阅完整步骤',
                        content: '1.注册尼日利亚区Apple ID；2.购买对应区域礼品卡；3.通过App Store订阅。ChatGPT Plus仅56元，Claude 90元。风险：封号且iOS礼品卡充值不退款',
                        source: '订阅技巧'
                    },
                    {
                        title: 'AI工具性能问题应对',
                        content: 'Cursor会"自嗨"生成虚假数据；Claude Code指令不清晰会简化检查步骤；GPT-4o响应变快但思考深度下降。解决方案：清晰指令、结果审查、多工具组合',
                        source: '问题解决'
                    },
                    {
                        title: 'SEO新趋势发现方法',
                        content: '刷X、Youtube等社交媒体比刷Google Trends更高效。如发现Midjourney Video等新兴需求。避免同质化内容竞争，关注产品本身洞察',
                        source: 'SEO策略'
                    },
                    {
                        title: 'Claude Code拼车方案',
                        content: '约360元/月，通过共享官方账号和代理IP解决网络和成本问题。比官方价格便宜但需要信任的组织者',
                        source: '成本优化'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'AI工具订阅成本激增',
                        content: 'Claude Max 250美元、O3 Plus等官方订阅价格高昂，催生低价区订阅、拼车等灰色方案',
                        source: '市场现状'
                    },
                    {
                        title: 'AI模型性能普遍下降',
                        content: '多个主流模型被反馈性能下降：响应变快但质量下降，出现"偷懒"、"撒谎"现象',
                        source: '技术趋势'
                    },
                    {
                        title: 'Midjourney Video成新热点',
                        content: '社交媒体上Midjourney视频功能引发关注，预示新的市场机会',
                        source: '产品动态'
                    },
                    {
                        title: '生财有术深海圈资源共享',
                        content: '海外AI产品线下课视频、生姜分享的海外产品打榜SOP等资源在社群内流传',
                        source: '社群动态'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: '海外AI产品线下课视频',
                        content: '生财有术｜深海圈分享的完整线下课程视频资源',
                        source: '课程资源'
                    },
                    {
                        title: '海外产品打榜SOP',
                        content: '作者"生姜"分享的系统化海外产品推广方法论',
                        source: '方法论'
                    },
                    {
                        title: '尼日利亚区Apple ID注册教程',
                        content: '详细的低价区账号注册和礼品卡购买流程',
                        source: '教程资源'
                    },
                    {
                        title: 'Claude Code拼车群',
                        content: '360元/月的官方账号共享方案，含代理IP服务',
                        source: '拼车服务'
                    },
                    {
                        title: 'Cloudflare Zero Trust配置',
                        content: '解决localhost https访问的详细配置教程',
                        source: '技术教程'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: '低价区订阅价格',
                        content: 'ChatGPT Plus: 56元\\nClaude: 90元\\n通过尼日利亚区Apple ID',
                        source: '灰色市场'
                    },
                    {
                        title: '官方订阅价格',
                        content: 'Claude Max: $250\\nClaude Code大杯: $200\\nO3 Plus: 高价',
                        source: '官方定价'
                    },
                    {
                        title: 'Claude Code拼车',
                        content: '约360元/月\\n共享官方账号\\n含代理IP服务',
                        source: '拼车方案'
                    },
                    {
                        title: 'Cursor订阅',
                        content: '标准版定价\\n1.2版本新增todo功能\\n与Claude组合使用',
                        source: '工具费用'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Claude Code和Cursor该选哪个？',
                        answer: '不是二选一，而是组合拳。Cursor擅长IDE集成和界面交互，Claude Code擅长复杂任务和自动化。建议根据具体场景混合使用',
                        source: '工具选择'
                    },
                    {
                        question: '低价区订阅安全吗？',
                        answer: '存在封号风险，iOS礼品卡充值被封不退款。尼日利亚区ChatGPT Plus仅56元但需自担风险。建议评估风险承受能力',
                        source: '订阅风险'
                    },
                    {
                        question: '如何管理AI完成高质量工作？',
                        answer: '把AI当实习生管理：先让GPT写清晰需求，再让Claude Code执行。提供精确指令，严格审查结果，不盲信自动化',
                        source: '工作方法'
                    },
                    {
                        question: '如何发现SEO新机会？',
                        answer: '刷X、Youtube等社交媒体比Google Trends更高效。关注产品本身洞察，避免同质化内容竞争',
                        source: 'SEO策略'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '低价区订阅封号风险',
                        content: '尼日利亚等低价区订阅存在封号风险，iOS礼品卡充值被封后不退款，需谨慎评估',
                        type: 'warning',
                        source: '订阅风险'
                    },
                    {
                        title: 'AI模型性能不稳定',
                        content: 'Cursor会生成虚假数据，Claude Code会简化步骤，GPT质量下降。不能盲目信任自动化结果',
                        type: 'warning',
                        source: '技术风险'
                    },
                    {
                        title: '拼车账号安全隐患',
                        content: '共享官方账号存在隐私和安全风险，需要找信任的组织者，谨防账号被盗或滥用',
                        type: 'info',
                        source: '账号安全'
                    }
                ]
            }
        },
        summary: '7月2日社群精华：Claude Code与Cursor组合拳策略成共识，低价区订阅教程引发热议但风险高，"把AI当实习生管理"工作流获广泛认可',
        highlights: [
            '🤝 组合拳策略',
            '💰 低价订阅',
            '👨‍💼 AI实习生',
            '⚠️ 性能下降'
        ]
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
    console.log('✅ 2025-07-02 详细内容已更新');
    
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
parse20250702();