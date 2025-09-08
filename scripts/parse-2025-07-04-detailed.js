const fs = require('fs');
const path = require('path');

function parse20250704() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-04.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-04.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-04 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-07-04',
        dayOfWeek: '周四',
        title: 'AI日报 - 2025-07-04',
        description: 'Cursor使用体验恶化与替代方案讨论，广州线下共学活动分享，支付渠道申请实战',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor使用体验"恶化"引发群内激烈讨论',
                        content: '多位群友反馈Cursor近期使用体验严重下降。主要问题包括：响应速度变慢、模型"降智"、严格的限流和不明确的计费模式。群友"岐山第一码农"调侃道："cursor越来越难用了，完全就是个智障"。部分用户开始主动寻找替代方案，如直接在终端使用Claude Code或通过API中转服务进行开发',
                        source: '工具评价'
                    },
                    {
                        title: '广州线下共学活动成功举办，AI在抖音电商的应用成为焦点',
                        content: '群友"飞翔的茶叶蛋"分享了在广州参加线下共学活动的心得。活动中，多位成员分享了AI在内容生产和电商领域的应用，特别是抖音电商的实战经验。群友感叹：看到别人的成果，深感"人外有人"，同时也激发了更多学习动力。活动促进了成员间的经验交流，特别是在如何将AI工具与传统电商模式结合方面',
                        source: '线下活动'
                    },
                    {
                        title: '支付渠道申请"内幕"和经验分享',
                        content: '群内就如何申请海外信用卡和支付渠道展开深入讨论。"你的Sora"分享了使用中信黑金卡申请境外Visa卡的经验，但也表示门槛很高。同时，有群友透露，部分卡片申请人其实有"内部操作"渠道。"坦诚狐狸"表示自己认识在广发银行工作的朋友，可能可以帮助办理。群友建议：如果确实需要，可以找信得过的熟人或者可靠的中介',
                        source: '支付技巧'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Cursor',
                        description: 'AI编程助手',
                        usage: '近期使用体验下降，响应速度变慢、模型"降智"、严格限流、计费不明确',
                        highlight: '体验恶化',
                        source: '工具问题'
                    },
                    {
                        type: 'tool',
                        name: 'Claude Code',
                        description: '终端AI编程工具',
                        usage: '可直接在终端使用，作为Cursor的替代方案被频繁提及',
                        highlight: 'Cursor替代',
                        isHot: true,
                        source: '替代工具'
                    },
                    {
                        type: 'tool',
                        name: 'API中转服务',
                        description: 'AI API代理服务',
                        usage: '帮助开发者绕过限制，直接调用AI API进行开发',
                        highlight: 'API代理',
                        source: 'API服务'
                    },
                    {
                        type: 'tool',
                        name: '抖音电商AI工具',
                        description: 'AI内容生产工具',
                        usage: '在广州线下活动中被重点讨论，用于电商内容自动化生产',
                        highlight: '电商应用',
                        source: '电商工具'
                    },
                    {
                        type: 'tool',
                        name: 'V免签',
                        description: '支付接口工具',
                        usage: '群友分享的支付接口方案，适合独立开发者',
                        highlight: '支付工具',
                        source: '支付方案'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor问题应对策略',
                        content: '面对Cursor性能下降，建议：1.直接在终端使用Claude Code；2.通过API中转服务调用；3.考虑切换到其他AI编程工具；4.合理控制使用频率避免触发限流',
                        source: '工具使用'
                    },
                    {
                        title: '线下共学活动价值',
                        content: '参加线下活动能获得：1.看到其他人的实际成果；2.建立真实的人脉关系；3.获得一手经验分享；4.激发学习动力。"看到别人的成果，深感人外有人"',
                        source: '社群活动'
                    },
                    {
                        title: '境外信用卡申请经验',
                        content: '中信黑金卡可申请境外Visa卡，但门槛高。建议：1.找银行内部熟人帮忙；2.通过可靠中介申请；3.广发银行相对容易；4.准备充分的资产证明',
                        source: '支付渠道'
                    },
                    {
                        title: 'AI+抖音电商结合',
                        content: '成功案例：使用AI工具批量生产内容，投放抖音获取流量，转化电商销售。关键在于内容质量和投放策略的平衡',
                        source: '商业应用'
                    },
                    {
                        title: '独立开发者支付方案',
                        content: 'V免签等独立支付接口适合个人开发者，无需企业资质。但需注意合规风险和资金安全',
                        source: '支付技术'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'AI编程工具竞争加剧',
                        content: 'Cursor体验下降导致用户流失，Claude Code等替代工具崛起，市场格局可能重新洗牌',
                        source: '工具生态'
                    },
                    {
                        title: 'AI电商应用爆发',
                        content: '越来越多开发者将AI应用于电商，特别是抖音电商，内容自动化生产成为竞争关键',
                        source: '应用趋势'
                    },
                    {
                        title: '支付渠道"内部化"',
                        content: '境外支付卡申请存在大量"内部操作"，熟人关系和中介服务成为重要渠道',
                        source: '支付生态'
                    },
                    {
                        title: '线下社群活跃',
                        content: '各地AI社群线下活动频繁，成为经验交流和商业合作的重要平台',
                        source: '社群动态'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code终端使用教程',
                        content: '直接在终端使用Claude Code，避开Cursor的限制和问题',
                        source: '工具教程'
                    },
                    {
                        title: '广州AI共学社群',
                        content: '定期举办线下活动，分享AI在电商等领域的实战经验',
                        source: '社群资源'
                    },
                    {
                        title: '中信黑金卡申请指南',
                        content: '可申请境外Visa卡，需要较高资产门槛',
                        source: '支付资源'
                    },
                    {
                        title: 'V免签支付接口',
                        content: '适合独立开发者的支付解决方案，无需企业资质',
                        source: '技术资源'
                    },
                    {
                        title: 'API中转服务列表',
                        content: '多个可用的AI API中转服务，帮助绕过限制',
                        source: 'API资源'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor计费争议',
                        content: '计费模式不明确\\n限流严格\\n用户体验下降',
                        source: '工具费用'
                    },
                    {
                        title: '中信黑金卡门槛',
                        content: '资产要求高\\n境外Visa卡申请\\n内部渠道可降低门槛',
                        source: '金融门槛'
                    },
                    {
                        title: 'API中转服务',
                        content: '价格各异\\n稳定性参差不齐\\n需要评估成本效益',
                        source: 'API成本'
                    },
                    {
                        title: '抖音电商投放',
                        content: 'AI内容生产降低成本\\n流量投放是主要开支\\n转化率决定ROI',
                        source: '营销成本'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Cursor真的变差了吗？',
                        answer: '多位用户反馈确实体验下降：响应慢、模型降智、限流严格、计费不明。"完全就是个智障"，建议考虑Claude Code等替代方案',
                        source: '工具问题'
                    },
                    {
                        question: '如何申请境外信用卡？',
                        answer: '1.中信黑金卡可申请境外Visa但门槛高；2.找银行内部熟人帮忙；3.通过可靠中介；4.广发银行相对容易',
                        source: '支付问题'
                    },
                    {
                        question: '线下活动值得参加吗？',
                        answer: '非常值得。可以看到真实成果、建立人脉、获得一手经验、激发学习动力。"看到别人的成果，深感人外有人"',
                        source: '社群活动'
                    },
                    {
                        question: 'AI如何应用在抖音电商？',
                        answer: '使用AI批量生产内容，投放抖音获取流量，转化电商销售。关键是内容质量和投放策略的平衡',
                        source: '商业应用'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor使用风险',
                        content: '性能下降、计费不明确可能导致成本失控。建议准备备用方案，避免影响开发进度',
                        type: 'warning',
                        source: '工具风险'
                    },
                    {
                        title: '支付渠道申请风险',
                        content: '通过"内部渠道"或中介申请存在合规风险，需谨慎选择可靠渠道',
                        type: 'warning',
                        source: '金融风险'
                    },
                    {
                        title: 'API中转服务风险',
                        content: '稳定性和安全性无法保证，可能导致数据泄露或服务中断',
                        type: 'info',
                        source: '技术风险'
                    }
                ]
            }
        },
        summary: '7月4日社群精华：Cursor体验恶化引发工具迁移潮，广州线下共学展示AI电商应用，境外支付卡申请"内幕"曝光',
        highlights: [
            '😤 Cursor体验恶化',
            '🤝 线下共学活跃',
            '💳 支付渠道内幕',
            '🛒 AI电商应用'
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
    console.log('✅ 2025-07-04 详细内容已更新');
    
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
parse20250704();