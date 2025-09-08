const fs = require('fs');
const path = require('path');

function parse20250610() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-06-10.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-06-10.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-06-10',
        dayOfWeek: '周一',
        title: 'AI日报 - 2025-06-10',
        description: '今日焦点：Cursor高效调试心法大公开，商业化落地深度探讨（收款渠道、定价模型、合规风险），Gemini 2.5-0605模型获赞，国内外市场策略明确分野。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor调试心法汇总',
                        content: '精准定位、质疑刹车、分步执行、计划先行、Ask模式，避免AI越改越乱',
                        source: '多位学员经验总结'
                    },
                    {
                        title: '国内外市场策略明确',
                        content: '国内必须微信支付宝，海外模式服务国内有法律风险，建议专注海外市场',
                        source: '刘小排、Moore助教'
                    },
                    {
                        title: 'Gemini 2.5-0605受好评',
                        content: '逻辑性和问题解决能力超越Claude-4-sonnet，尤其在非UI工作上表现出色',
                        source: '交流2群学员'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Gemini 2.5-0605',
                        description: '最新Cursor集成模型',
                        usage: '逻辑性强，问题解决能力优于Claude-4-sonnet，非UI界面工作推荐',
                        highlight: '性能超越Claude',
                        isHot: true,
                        source: 'Moore助教'
                    },
                    {
                        type: 'tool',
                        name: 'AI市场分析工具',
                        description: '输入点子生成报告',
                        usage: 'https://aiinsightradar.com 含竞品矩阵、差异化雷达图',
                        highlight: '关键词理解严格',
                        isNew: true,
                        source: 'Perry'
                    },
                    {
                        type: 'tool',
                        name: '清流待办',
                        description: 'AI任务提取工具',
                        usage: 'https://clearflow.enchenggc.org 从口语化文本中提取待办事项',
                        highlight: '支持手机端',
                        isNew: true,
                        source: 'Eliot'
                    },
                    {
                        type: 'tool',
                        name: 'Flowith Neo',
                        description: 'AI写作工具',
                        usage: '适合自媒体和写报告，不适合编码和需求讨论',
                        highlight: '邀请码热门',
                        source: '交流2群学员'
                    },
                    {
                        type: 'tool',
                        name: 'Tripo3D优惠',
                        description: '3D/AR模型工具',
                        usage: '优惠码TRIPOSTUDIO526，1美元购买19.9美元专业版月会员',
                        highlight: '支持支付宝',
                        isHot: true,
                        source: '交流2群学员'
                    },
                    {
                        type: 'tool',
                        name: 'Cursor规则库',
                        description: '优秀Rules收集',
                        usage: 'GitHub仓库awesome-cursor-rules-mdc，规范开发减少问题',
                        highlight: '开源资源',
                        source: '交流1群学员'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor高效调试五法',
                        content: '精准定位代码块、敢于质疑AI、分步执行引导、计划先行确认、Ask模式精准对话',
                        source: '青雨等多位学员'
                    },
                    {
                        title: '避免AI逻辑死循环',
                        content: '当AI改半天无效时，反问"有必要吗？"，人工介入指出问题并分步引导',
                        source: '交流1群学员'
                    },
                    {
                        title: 'Lovable局限性',
                        content: '非Next.js基础，需自写后端，存在API KEY暴露前端风险，转换易出错',
                        source: '交流1群学员'
                    },
                    {
                        title: 'Google AdSense通过经验',
                        content: '初次被拒后持续优化SEO、重构落地页、新增博客栏目、开发新内容终获通过',
                        source: '交流2群学员'
                    },
                    {
                        title: '订阅积分制设计',
                        content: '套餐解锁功能与积分分离，不允许重复订阅同级套餐，可单独购买积分包',
                        source: '交流1群讨论'
                    },
                    {
                        title: 'Supabase多项目问题',
                        content: 'Google登录后回调地址出错，需仔细配置多项目共用设置',
                        source: '巴黎城下的小铁匠'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: '国内外市场合规分野',
                        content: '海外AI模型服务国内用户违反数据安全法，最高面临罚款，建议专注海外',
                        source: '刘小排、Moore助教'
                    },
                    {
                        title: 'OpenAI服务不稳定',
                        content: '多时段ChatGPT网页版和API访问缓慢报错，官方服务抽风',
                        source: '多位学员反馈'
                    },
                    {
                        title: '支付本土化必要性',
                        content: '国内市场必须接入微信支付宝，否则付费转化率极低',
                        source: '刘小排'
                    },
                    {
                        title: 'Creem支付接入难',
                        content: '账号申请成功仍被要求修改，支付回调接口报500错误，需细查日志',
                        source: '多位学员经历'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor规则库',
                        content: 'https://github.com/sanjeed5/awesome-cursor-rules-mdc/tree/main/rules-mdc',
                        source: '交流1群学员'
                    },
                    {
                        title: '服务状态监控',
                        content: 'https://downdetector.com/status/openai - 判断是否官方服务问题',
                        source: '交流1群学员'
                    },
                    {
                        title: 'AI市场分析工具',
                        content: 'https://aiinsightradar.com - 生成竞品矩阵和差异化分析',
                        source: 'Perry'
                    },
                    {
                        title: '清流待办',
                        content: 'https://clearflow.enchenggc.org - 口语化文本提取任务',
                        source: 'Eliot'
                    },
                    {
                        title: 'Creem申请教程',
                        content: 'https://scys.com/articleDetail/xq_topic/8852488525882522',
                        source: '星球内教程'
                    },
                    {
                        title: '响应式设计核心',
                        content: 'tailwindcss默认移动端优先，关键在响应式UI设计',
                        source: '刘小排'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Tripo3D限时优惠',
                        content: '优惠码TRIPOSTUDIO526\\n原价19.9美元\\n现价1美元\\n支持支付宝',
                        source: '交流2群'
                    },
                    {
                        title: '订阅模式建议',
                        content: '套餐与积分分离\\n同级套餐不可重复\\n积分包可单独购买\\n升级套餐按天折算',
                        source: '交流1群讨论'
                    },
                    {
                        title: 'API成本考量',
                        content: 'DALL-E 3调用失败\\n账户有余额仍报错\\n需检查额度限制',
                        source: '交流2群学员'
                    },
                    {
                        title: '合规成本警示',
                        content: '违反数据安全法\\n最高面临巨额罚款\\n合规成本需提前考虑',
                        source: '助教提醒'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '如何高效让Cursor改bug？',
                        answer: '精准定位代码块，不要笼统描述；发现AI改半天时质疑它；分步引导执行',
                        source: '青雨等学员'
                    },
                    {
                        question: '国内产品能用海外模式吗？',
                        answer: '不建议，存在GFW封禁和数据安全法风险，国内必须用微信支付宝',
                        source: '刘小排、Moore助教'
                    },
                    {
                        question: 'Cursor项目卡死怎么办？',
                        answer: '删除项目损坏的最近文件夹可解决',
                        source: '陈建强Eric'
                    },
                    {
                        question: '用户重复订阅如何处理？',
                        answer: '不允许重复订阅同级套餐，可引导升级或单独购买积分包',
                        source: '交流1群讨论'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '数据安全法风险',
                        content: '海外AI模型服务国内用户涉嫌非法跨境传输数据，最高面临罚款',
                        type: 'warning',
                        source: 'Moore助教'
                    },
                    {
                        title: 'API KEY暴露风险',
                        content: 'Lovable等工具可能暴露API KEY到前端，需谨慎处理',
                        type: 'warning',
                        source: '交流1群学员'
                    },
                    {
                        title: 'OpenAI服务不稳定',
                        content: 'ChatGPT和API频繁出现访问问题，建议准备备用方案',
                        type: 'info',
                        source: '多位学员'
                    }
                ]
            }
        },
        summary: 'Cursor调试心法成为核心议题，国内外市场策略差异明确，Gemini 2.5新模型表现优异，商业化落地问题获深度探讨',
        highlights: ['🎯 Cursor调试心法', '⚖️ 合规风险警示', '🚀 Gemini 2.5领先', '💰 Tripo3D优惠']
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-06-10 详细内容已更新');
    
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
parse20250610();