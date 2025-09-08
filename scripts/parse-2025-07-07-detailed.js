const fs = require('fs');
const path = require('path');

function parse20250707() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-07.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-07.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-07 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-07-07',
        dayOfWeek: '周日',
        title: 'AI日报 - 2025-07-07',
        description: 'AI编程助手大洗牌Cursor用户涌向Augment，Claude Code API攻防战，Neptune v3模型传闻',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'AI编程助手大洗牌：Cursor体验骤降，用户涌向Augment与Claude Code',
                        content: '群内大量开发者反馈，AI编程助手Cursor近期出现严重性能问题，包括响应速度变慢、模型"降智"、严格的限流和不明确的计费模式。许多用户表示体验"完全就是个智障"，并开始主动寻找替代品。Augment因其更优的性能和目前免费的策略，被频繁推荐和试用。更多专业用户则选择放弃集成IDE，直接在终端使用Claude Code或通过API中转服务进行开发',
                        source: '工具洗牌'
                    },
                    {
                        title: 'Claude Code API攻防战：从免费薅羊毛到解决网络封锁',
                        content: '随着Claude Code的普及，如何获取和稳定使用其API成为核心议题。群友分享了可领取$100免费额度的中转站，但同时也遇到了第三方服务商上游服务不稳、频繁报403错误的问题。为解决官方的网络封锁，群内展开了关于网络环境的深度讨论，从基础的VPN节点切换，到使用链式代理（"小飞机"+住宅IP）和IP质量检测工具（ping0.cc）来确保账户安全',
                        source: 'API攻防'
                    },
                    {
                        title: 'Claude "Neptune v3" 模型传闻与实战技巧涌现',
                        content: '群内出现关于Anthropic即将发布Claude Neptune v3模型的传闻，据称其数学能力将有显著提升，预示着新的应用机会。同时，围绕现有Claude Code的实战技巧层出不穷，包括通过创建新项目解决代码生成质量不佳的问题、开发自定义命令提示器，以及利用官方文档中的Agent进行免费的知识库问答',
                        source: '模型传闻'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Augment',
                        description: 'VS Code插件，Cursor替代品',
                        usage: '被频繁用作Cursor的替代品，在API对接和代码生成方面比当前版本的Cursor更流畅、问题更少。目前提供14天免费试用',
                        highlight: '免费试用',
                        isNew: true,
                        isHot: true,
                        source: '工具新秀'
                    },
                    {
                        type: 'tool',
                        name: 'Claude Neptune v3',
                        description: '传闻中的新模型',
                        usage: '据传Anthropic即将发布，数学能力将有显著提升，预示着新的应用机会',
                        highlight: '数学能力',
                        source: '模型传闻'
                    },
                    {
                        type: 'tool',
                        name: 'ping0.cc',
                        description: 'IP质量检测工具',
                        usage: '用于检测IP质量，住宅IP评分需低于20分，确保Claude账户安全',
                        highlight: 'IP检测',
                        source: '安全工具'
                    },
                    {
                        type: 'tool',
                        name: 'Claude Code中转站',
                        description: '$100免费额度API服务',
                        usage: '群友分享可领取$100免费额度，但存在上游服务不稳、频繁报403错误的问题',
                        highlight: '免费额度',
                        source: 'API服务'
                    },
                    {
                        type: 'tool',
                        name: '链式代理',
                        description: '小飞机+住宅IP组合',
                        usage: '解决Claude官方网络封锁，小飞机可以便宜，但落地IP必须是住宅IP',
                        highlight: '网络方案',
                        source: '代理技术'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor性能问题解决',
                        content: '关闭VPN/网络代理。Cursor在中国网络环境下可以直连，开启代理反而可能导致连接问题。"Cursor卡在Generating状态或频繁提示VPN问题"的解决方案',
                        source: '故障排除'
                    },
                    {
                        title: 'Claude Code重开项目技巧',
                        content: '如果一次生成的代码不行，问题太多，有个技巧。就是重新开一个新项目，同样的指令，再发一次，试试。能有效提升代码生成质量',
                        source: '使用技巧'
                    },
                    {
                        title: 'API额度消耗控制',
                        content: '有用户一天内消耗了$40的API额度。使用Gemini 2.5在Cursor中拆解PRD，连续点击了7次"继续"才完成。建议合理规划使用场景',
                        source: '成本控制'
                    },
                    {
                        title: '住宅IP配置方案',
                        content: '小飞机可以是便宜大家都在用的，但是落地IP必须是住宅IP。住宅IP评分需低于20分，使用ping0.cc检测IP质量',
                        source: '网络配置'
                    },
                    {
                        title: 'Augment vs Cursor实战',
                        content: '我发现用augmet code对接api一次搞定，用cursor调半天。augment用起来还不错，这几天corsur老抽抽，看来遇到对手了',
                        source: '工具对比'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor用户大规模流失',
                        content: 'Cursor因性能下降和计费问题遭遇大量用户流失。订阅从免费500次Max模式改为付费，没有开200的订阅完全不能用',
                        source: '市场动态'
                    },
                    {
                        title: 'Claude Neptune v3即将发布',
                        content: '传闻Anthropic即将发布Claude Neptune v3模型，数学能力将有显著提升，预示着新的应用机会',
                        source: '模型进展'
                    },
                    {
                        title: 'AI编程工具格局重塑',
                        content: 'Augment与直接调用Claude Code API成为新宠，专业用户选择放弃集成IDE，直接在终端使用',
                        source: '工具生态'
                    },
                    {
                        title: 'API中转市场混乱',
                        content: '天下没有免费的套餐，现在大厂卖claudecode的，最起码要有客服和微信群，否则出了问题也找不到人',
                        source: '市场乱象'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Augment 14天免费试用',
                        content: 'VS Code插件，Cursor替代品，在API对接和代码生成方面表现优秀',
                        source: '免费工具'
                    },
                    {
                        title: '$100免费额度中转站',
                        content: '群友分享的Claude Code API中转服务，可领取免费额度，但稳定性待考',
                        source: 'API资源'
                    },
                    {
                        title: 'ping0.cc IP检测',
                        content: '检测IP质量的工具，确保住宅IP评分低于20分',
                        source: '检测工具'
                    },
                    {
                        title: '官方文档Agent',
                        content: '利用官方文档中的Agent进行免费的知识库问答，使用3.7 Sonnet模型',
                        source: '免费资源'
                    },
                    {
                        title: '链式代理配置教程',
                        content: '小飞机+住宅IP的组合方案，解决Claude官方网络封锁',
                        source: '技术方案'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor订阅变化',
                        content: '免费500次Max模式取消\\n付费订阅$200/月\\n免费模型性能不足',
                        source: '工具定价'
                    },
                    {
                        title: 'API额度消耗',
                        content: '一天消耗$40额度\\nGemini 2.5拆解PRD\\n连续7次继续才完成',
                        source: '使用成本'
                    },
                    {
                        title: '中转API价格',
                        content: '约¥150-300\\n提供稳定服务\\n需要客服支持',
                        source: 'API定价'
                    },
                    {
                        title: 'Augment试用',
                        content: '14天免费试用\\n后续定价待定\\n性能优于Cursor',
                        source: '免费资源'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Cursor为什么变这么难用？',
                        answer: '近期出现严重性能问题：响应速度变慢、模型"降智"、严格限流、计费不明确。免费500次Max模式取消，没有开200订阅完全不能用。用户评价"完全就是个智障"',
                        source: '工具问题'
                    },
                    {
                        question: '如何稳定使用Claude Code？',
                        answer: '1.使用链式代理（小飞机+住宅IP）；2.住宅IP评分需低于20分；3.使用ping0.cc检测IP质量；4.选择有客服的中转服务商',
                        source: '使用技巧'
                    },
                    {
                        question: 'Augment真的比Cursor好用吗？',
                        answer: '多位用户反馈：augmet code对接api一次搞定，用cursor调半天。目前14天免费试用，在API对接和代码生成方面确实更流畅',
                        source: '工具对比'
                    },
                    {
                        question: 'Claude Neptune v3什么时候发布？',
                        answer: '目前仅是传闻，据称数学能力将有显著提升。官方文档Agent使用的是3.7 Sonnet模型，新模型值得期待',
                        source: '模型动态'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'API中转服务风险',
                        content: '第三方服务商上游服务不稳，频繁报403错误。选择需谨慎，最起码要有客服和微信群支持',
                        type: 'warning',
                        source: '服务风险'
                    },
                    {
                        title: 'API额度消耗过快',
                        content: '有用户一天内消耗$40额度，使用时需合理规划场景，避免超支',
                        type: 'warning',
                        source: '成本风险'
                    },
                    {
                        title: 'IP封号风险',
                        content: '使用非住宅IP可能导致Claude账号被封。务必使用ping0.cc检测，确保评分低于20分',
                        type: 'warning',
                        source: '账号安全'
                    }
                ]
            }
        },
        summary: '7月7日社群精华：Cursor性能崩溃引发用户大迁移至Augment，Claude Code API使用攻防战激烈，Neptune v3新模型传闻引发期待',
        highlights: [
            '💥 Cursor崩溃',
            '🚀 Augment崛起',
            '🔐 API攻防战',
            '🎯 Neptune v3'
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
    console.log('✅ 2025-07-07 详细内容已更新');
    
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
parse20250707();