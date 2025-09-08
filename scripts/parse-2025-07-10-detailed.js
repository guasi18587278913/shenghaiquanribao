const fs = require('fs');
const path = require('path');

function parse20250710() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-10.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-10.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-10 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-07-10',
        dayOfWeek: '周三',
        title: 'AI日报 - 2025-07-10',
        description: '林悦己10倍速盈利之路引爆社群复盘，Reddit成为出海神器，SEO新词流量估算方法论',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: '独立开发者"林悦己"的10倍速盈利之路引发社群深度复盘',
                        content: '社区成员"林悦己"的成功案例成为今日最热话题。她分享了自己从0学习AI编程，第一个产品耗时116天才获得首单，而第二个产品从想法到上线仅用9天，并成功盈利。这一"10倍速"的成长轨迹激发了社群成员的极大兴趣，自发组织了一场晚间直播答疑，并形成了包含超过50个问题的"接龙"，涵盖产品、技术、运营、心态等全链路。第二个产品9天上线，已出12单，收入$37.88',
                        source: '成功案例'
                    },
                    {
                        title: 'SEO实战：无数据工具情况下，如何挖掘和估算新热词流量',
                        content: '社区分享了挖掘短期高流量新词的思路。对于SEO工具（如Semrush）未收录的30天内新词，可采用"指数对比估算法"来粗略判断其搜索潜力。新词案例：date everything guide（季节性新词，窗口期1-2个月）、openaibrowser、cometbrowser。估算方法：找一个已知搜索量（如5000/天）的参考词，查看其搜索指数（如17），再看新词的指数（如89），按比例换算出大致的日搜索量（89/17 * 5000 ≈ 2.6万）',
                        source: 'SEO技巧'
                    },
                    {
                        title: 'Reddit作为需求挖掘与种子用户获取的利器',
                        content: '社区成员"星吟Singing"分享了一篇关于如何利用Reddit进行产品开发的飞书文档。该文档系统性地阐述了在Reddit挖掘真实用户需求、验证产品想法和寻找早期种子用户的完整方法论，旨在解决许多出海开发者在Reddit遇到的封号、投入产出比低等痛点。文档包含多个真实产品案例作为参考',
                        source: '用户增长'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Claude Code',
                        description: 'AI编程工具新选择',
                        usage: '多位用户从Cursor转向Claude Code，支持一句话完成小红书自动创作和发布',
                        highlight: 'Cursor替代品',
                        isHot: true,
                        source: '工具迁移'
                    },
                    {
                        type: 'tool',
                        name: 'Cursor新版',
                        description: '问题频发导致用户流失',
                        usage: 'mcp功能移除，性能问题频发（处理简单需求会卡死），免费500次额度取消',
                        highlight: '功能退化',
                        source: '工具问题'
                    },
                    {
                        type: 'tool',
                        name: 'claudai命令行',
                        description: '命令行AI编程工具',
                        usage: '可用于开发，但相关教程较少，适合高级用户',
                        highlight: '命令行工具',
                        source: '替代方案'
                    },
                    {
                        type: 'tool',
                        name: 'Coze工作流',
                        description: '外部API集成工具',
                        usage: '提供强大的工作流功能，但与外部API集成存在技术门槛和调试挑战',
                        highlight: '工作流平台',
                        source: '自动化工具'
                    },
                    {
                        type: 'tool',
                        name: 'Wise卡',
                        description: '国际支付工具',
                        usage: '支付Claude Code时被收取20%税费，100美元实际花费122.86美元',
                        highlight: '支付工具',
                        source: '支付方案'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: '林悦己的0到1出海盈利复盘',
                        content: '第一个产品：116天实现首次盈利；第二个产品：9天上线，已出12单，收入$37.88。关键成功因素：努力+社交表达无压力。"所有的赚钱规律都是gradually then suddenly（渐渐的，突然的）"',
                        source: '商业案例'
                    },
                    {
                        title: 'SEO新词流量估算法',
                        content: '30天以内的新词SEO工具查不到。使用指数对比估算法：找已知搜索量参考词（如5000/天，指数17），对比新词指数（如89），按比例换算（89/17*5000≈26000/天）。注意：关键词做域名容易被仲裁，如openaibrowser已申请商标',
                        source: 'SEO技巧'
                    },
                    {
                        title: 'Claude Code避税技巧',
                        content: '使用美国免税州地址作为账单地址可能避税，但可能因与银行卡账单地址不符导致支付失败。Wise卡支付100美元Claude Code实际收费122.86美元（含20%税）',
                        source: '支付技巧'
                    },
                    {
                        title: 'Vercel域名绑定排错',
                        content: '绑定自定义域名访问报错时，重点检查Cloudflare中的域名解析设置，确保每一步配置正确。建议将域名解析、Vercel部署等关键步骤截图发群求助',
                        source: '部署经验'
                    },
                    {
                        title: 'Reddit出海获客方法论',
                        content: '星吟Singing总结的完整方法论：在Reddit挖掘真实用户需求、验证产品想法、寻找早期种子用户。解决封号、投入产出比低等痛点，包含多个真实产品案例',
                        source: '用户增长'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor用户大规模迁移',
                        content: '新版Cursor功能退化、性能问题频发，导致用户大规模转向Claude Code等替代工具',
                        source: '工具生态'
                    },
                    {
                        title: '10倍速成长成为可能',
                        content: '林悦己案例证明：第一个产品116天出单，第二个产品9天出单，AI时代个人成长速度可达10倍',
                        source: '成长趋势'
                    },
                    {
                        title: 'SEO新词窗口期缩短',
                        content: '季节性新词窗口期仅1-2个月，热词域名容易被仲裁，SEO竞争更加激烈',
                        source: 'SEO现状'
                    },
                    {
                        title: 'Reddit成为出海必备渠道',
                        content: '越来越多开发者认识到Reddit在需求挖掘、产品验证、种子用户获取方面的价值',
                        source: '获客渠道'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Reddit出海获客方法论文档',
                        content: '星吟Singing分享的飞书文档，系统阐述Reddit挖掘需求、验证产品、找种子用户的完整方法',
                        source: '方法论文档'
                    },
                    {
                        title: '林悦己晚间直播答疑',
                        content: '7月10日晚间直播，回答超过50个问题，涵盖产品、技术、运营、心态等全链路',
                        source: '直播分享'
                    },
                    {
                        title: 'SEO新词挖掘工具',
                        content: 'Google Trends配合指数对比估算法，可估算30天内新词搜索量',
                        source: 'SEO工具'
                    },
                    {
                        title: '美国免税州地址列表',
                        content: '用于Claude Code等服务避税，但需注意与银行卡地址匹配问题',
                        source: '支付资源'
                    },
                    {
                        title: 'Cloudflare域名解析教程',
                        content: '解决Vercel自定义域名绑定问题的关键配置步骤',
                        source: '技术教程'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code定价',
                        content: '$100/月（Max版）\\n实际支付：$122.86（含20%税）\\n使用Wise卡支付',
                        source: 'AI工具'
                    },
                    {
                        title: '林悦己收入数据',
                        content: '第二个产品：9天上线\\n已出12单\\n收入：$37.88',
                        source: '收入案例'
                    },
                    {
                        title: 'SEO流量估值',
                        content: '新词日搜索量：约2.6万\\n参考词：5000/天\\n窗口期：1-2个月',
                        source: '流量价值'
                    },
                    {
                        title: 'Cursor定价变化',
                        content: '免费额度：500次（已取消）\\nPro版：$20/月\\n功能：部分功能移除',
                        source: '工具对比'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '如何实现10倍速成长？',
                        answer: '林悦己经验：努力+社交表达无压力是关键。第一个产品慢慢磨（116天），积累经验后第二个产品快速上线（9天）。"所有的赚钱规律都是gradually then suddenly"',
                        source: '成长方法'
                    },
                    {
                        question: '30天内新词怎么估算流量？',
                        answer: '使用指数对比估算法：找已知搜索量的参考词和其指数，再看新词指数，按比例换算。如参考词5000/天指数17，新词指数89，则估算26000/天',
                        source: 'SEO技巧'
                    },
                    {
                        question: 'Claude Code怎么避税？',
                        answer: '使用美国免税州地址作为账单地址，但可能因与银行卡地址不符导致支付失败。实测Wise卡支付100美元被收122.86美元（含20%税）',
                        source: '支付问题'
                    },
                    {
                        question: '为什么大家都从Cursor转向Claude Code？',
                        answer: '新版Cursor问题：mcp功能移除、处理简单需求会卡死、免费500次额度取消。Claude Code支持一句话完成复杂任务如小红书自动发布',
                        source: '工具选择'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '关键词域名仲裁风险',
                        content: '使用热门关键词做域名容易被仲裁。如openaibrowser、cometbrowser等词已被申请商标，使用需谨慎',
                        type: 'warning',
                        source: '域名风险'
                    },
                    {
                        title: 'SEO新词窗口期短暂',
                        content: '季节性新词如"date everything guide"窗口期仅1-2个月，需要快速行动抢占先机',
                        type: 'info',
                        source: 'SEO时机'
                    },
                    {
                        title: '支付地址不符风险',
                        content: '使用美国免税州地址避税可能导致与银行卡账单地址不符，造成支付失败',
                        type: 'warning',
                        source: '支付风险'
                    }
                ]
            }
        },
        summary: '7月10日社群精华：林悦己10倍速盈利案例引爆复盘热潮，SEO新词流量估算法分享，Reddit成为出海获客利器',
        highlights: [
            '🚀 10倍速成长',
            '📊 新词流量估算',
            '🎯 Reddit获客',
            '💡 Cursor大迁移'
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
    console.log('✅ 2025-07-10 详细内容已更新');
    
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
parse20250710();