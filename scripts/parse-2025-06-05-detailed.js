const fs = require('fs');
const path = require('path');

function parse20250605() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-06-05.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-06-05.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-06-05',
        dayOfWeek: '周三',
        title: 'AI日报 - 2025-06-05',
        description: '今日重磅：ChatGPT Team 1美元优惠引爆群聊，Claude Code降价到Pro套餐，Cursor MCP工具配置深入，产品差异化战略讨论。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'ChatGPT Team 1美元优惠',
                        content: '官方推出Team套餐首月1美元优惠，可开5个席位，支持野卡支付，多人成功薅羊毛',
                        source: '书虫——麻雀API找我'
                    },
                    {
                        title: 'Claude Code降价',
                        content: 'Anthropic将Claude Code模型下放至$20/月Pro套餐，编码能力出色',
                        source: '刘小排'
                    },
                    {
                        title: 'Cursor MCP工具爆发',
                        content: '社群涌现多个MCP工具，用满每次25次工具调用额度，最大化500次高级额度价值',
                        source: 'kun-g、sanshao85'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'VC-Buddy-MCP',
                        description: 'Cursor MCP改良版工具',
                        usage: '增加语音输入和TODO管理，最大化利用Cursor额度',
                        highlight: '用满每次25次工具调用',
                        isNew: true,
                        source: 'kun-g'
                    },
                    {
                        type: 'tool',
                        name: 'mcp-feedback-collector-web',
                        description: '全新开源MCP工具',
                        usage: '支持远程服务器和图片，增强Cursor交互能力',
                        highlight: '完全开源免费',
                        isNew: true,
                        source: 'sanshao85'
                    },
                    {
                        type: 'tool',
                        name: 'ChatGPT Team',
                        description: 'Team套餐限时优惠',
                        usage: '首月1美元，5个席位，需美国IP，支持野卡',
                        highlight: '第二月需取消否则$150',
                        isHot: true,
                        source: '官方活动'
                    },
                    {
                        type: 'tool',
                        name: 'Claude Code',
                        description: '编码能力强大的模型',
                        usage: '降价至Pro套餐$20/月，每5小时更新额度',
                        highlight: '与Cursor配合使用效果佳',
                        isUpdate: true,
                        source: 'Anthropic'
                    },
                    {
                        type: 'tool',
                        name: 'nextline.ai',
                        description: '聊天回复建议工具',
                        usage: '直男撩妹助手的对标产品',
                        highlight: '提供关系阶段话术',
                        source: 'Poppin_XT'
                    },
                    {
                        type: 'tool',
                        name: 'Clarity录屏',
                        description: '网站用户行为分析',
                        usage: '发现Creem审核员行为，帮助通过支付审核',
                        highlight: '可回放用户操作',
                        source: '学员分享'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Creem审核技巧',
                        content: '用户证言需真实或链接到社交媒体，可先删除证言通过审核后加回，点击complete onboarding重新审核',
                        source: '刘小排'
                    },
                    {
                        title: 'Vercel自动部署终极方案',
                        content: '手动配置GitHub Webhook，确保代码推送100%触发部署，检查Git账户与Vercel绑定一致性',
                        source: '星城祝大家2025健康快乐'
                    },
                    {
                        title: 'MCP原理解析',
                        content: '让每次Cursor请求用满25次工具调用额度，最大化500次高级额度价值',
                        source: '交流1群用户'
                    },
                    {
                        title: '产品差异化战略',
                        content: '不为世界提供差异化价值的产品不应该存在，可从产品本身或流量渠道差异化',
                        source: '刘小排'
                    },
                    {
                        title: '干中学方法论',
                        content: '看懂AI写的每一行代码，把AI反馈当学习机会，而非沉迷教程',
                        source: '刘小排'
                    },
                    {
                        title: 'API跨域解决',
                        content: 'Replicate的Flux有跨域问题，OpenRouter没有，需后端代理或CORS配置',
                        source: '学员讨论'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: '支付平台审核趋严',
                        content: '国外支付平台对网站信息真实性要求严格，假用户证言会被拒',
                        source: '刘小排'
                    },
                    {
                        title: '红海市场破局',
                        content: 'Toolify排行榜都是高手，不建议直接抄袭，需找差异化价值',
                        source: 'sanlengcao、刘小排'
                    },
                    {
                        title: 'Claude使用限制',
                        content: '每5小时更新额度，不经用，建议难题交给Claude Code',
                        source: '用户讨论'
                    },
                    {
                        title: 'AI回复过于直接',
                        content: '直男撩妹助手反馈"好尬"，需根据关系阶段提供不同话术',
                        source: 'a4520a项目反馈'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'ChatGPT Team优惠链接',
                        content: 'https://chatgpt.com/?...promo_campaign=team1dollar... 需美国IP',
                        source: '书虫——麻雀API找我'
                    },
                    {
                        title: 'VC-Buddy-MCP源码',
                        content: 'kun-g改良版MCP工具，增加语音输入和TODO管理',
                        source: 'kun-g'
                    },
                    {
                        title: 'GitHub Webhook配置',
                        content: '手动配置确保自动部署的详细两步操作指南',
                        source: '星城祝大家2025健康快乐'
                    },
                    {
                        title: '产品差异化课程',
                        content: '刘小排"一百万种可能"和生财帖子',
                        source: '刘小排'
                    },
                    {
                        title: '直播PPT资料',
                        content: 'AI产品-走出新手村主题分享PPT',
                        source: '刘小排、赵小明'
                    },
                    {
                        title: 'Clarity网站分析',
                        content: '录屏功能帮助理解审核员行为',
                        source: '学员实践'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'ChatGPT Team套餐',
                        content: '首月$1（5席位）\n第二月$150/5人或$30/人\n需及时取消避免续费',
                        source: '官方优惠'
                    },
                    {
                        title: 'Claude Pro降价',
                        content: '原昂贵的Claude Code\n现$20/月Pro套餐即可使用\n每5小时更新额度',
                        source: 'Anthropic'
                    },
                    {
                        title: 'Cursor额度优化',
                        content: '500次高级额度\n通过MCP工具用满25次/请求\n价值最大化',
                        source: 'MCP工具'
                    },
                    {
                        title: 'Gemini 2.0 Flash',
                        content: '免费额度充足\n适合自动配图等任务',
                        source: '小耳朵'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'MCP工具如何配置？',
                        answer: '按linux.do教程配置，用满每次25次工具调用额度，注意交互逻辑和消耗次数',
                        source: 'kun-g、社群讨论'
                    },
                    {
                        question: 'Creem审核被拒怎么办？',
                        answer: '检查用户证言真实性，可链接社交媒体证明，或先删除证言通过后加回',
                        source: '刘小排'
                    },
                    {
                        question: 'Vercel不自动部署？',
                        answer: '手动配置GitHub Webhook，检查Git账户与Vercel绑定一致性',
                        source: '星城祝大家2025健康快乐'
                    },
                    {
                        question: '如何在红海市场突围？',
                        answer: '不直接抄袭，寻找产品本身或流量渠道的差异化价值',
                        source: '刘小排'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'ChatGPT续费陷阱',
                        content: '首月优惠后需及时取消，否则第二月按$150自动续费',
                        type: 'warning',
                        source: '${wxid_azip4xcyr87p22}'
                    },
                    {
                        title: '支付审核风险',
                        content: '虚假用户证言会导致Creem审核失败，影响产品上线',
                        type: 'danger',
                        source: '${wxid_7483c6zwueat22}'
                    },
                    {
                        title: 'Claude额度限制',
                        content: '每5小时更新，使用不经济，需合理规划使用场景',
                        type: 'info',
                        source: '用户反馈'
                    }
                ]
            }
        },
        summary: 'ChatGPT Team 1美元优惠引爆，Claude Code降价普惠，MCP工具助力Cursor额度最大化',
        highlights: ['💰 ChatGPT 1美元优惠', '🤖 Claude Code降价', '🔧 MCP工具爆发', '📈 差异化战略']
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-06-05 详细内容已更新');
    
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
parse20250605();