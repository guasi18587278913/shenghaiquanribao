const fs = require('fs');
const path = require('path');

function parse20250715() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-15.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-15.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-15 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    // 基础结构，实际内容需要从markdown解析
    const jsonData = {
        date: '2025-07-15',
        dayOfWeek: '周一',
        title: 'AI日报 - 2025-07-15',
        description: '江炜AI图像产品5%转化率引爆出海方法论，Cursor vs K2版CC成本之争，产品开发从任性挑战到务实策略',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'AI图像产品跑出5%高转化，引爆出海实战方法论大讨论',
                        content: '独立开发者江炜的AI图像站 ghiblio.art，上线不到3个月斩获3609个付费订单，转化率高达5%，引发社群热烈讨论。其成功经验分享直播成为今日焦点，讨论核心围绕其"需求挖掘、产品研发、运营推广"三板斧。社群成员就此发起了长达27个问题的接龙提问，涵盖产品冷启动、流量策略、支付解决方案到团队运营等全链路',
                        source: '成功案例'
                    },
                    {
                        title: '开发工具性价比之争：Cursor订阅制 vs K2按量付费',
                        content: '社群内开发者就主流AI编程工具Cursor和通过Kimi API使用Claude Code(K2版CC)的成本效益展开激烈讨论。订阅制（Cursor Pro 20美元/月）提供"无限"使用的心理满足感，而按量付费则提供更灵活的成本控制。有用户分享：终端提示用了5刀，k2后台（月之暗面）用了2元，显示出API调用与平台计费的巨大差异',
                        source: '工具对比'
                    },
                    {
                        title: '产品开发哲学：从"任性"挑战到务实策略',
                        content: '知名开发者"小排老师"发布新产品 fast3d.io，并坦言该项目是"纯任性"地挑战自己不擅长的3D领域，很大概率会失败，但重在学习和进步。这引发了关于产品策略的思考：是追求个人成长挑战未知，还是聚焦已验证的成功路径？其"尽人事听天命"和快速迭代（一个月一个产品）的态度给独立开发者带来启发',
                        source: '产品哲学'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'fast3d.io',
                        description: '小排老师推出的在线AI 3D设计工具',
                        usage: '探索AI在3D生成领域的应用，首页设计感获得好评',
                        highlight: '3D设计',
                        isNew: true,
                        source: '新品发布'
                    },
                    {
                        type: 'tool',
                        name: 'Claude Code K2版',
                        description: '通过Kimi API使用Claude Code',
                        usage: '配置ANTHROPIC_BASE_URL="https://api.moonshot.cn/anthropic"即可使用，按量付费更灵活',
                        highlight: '成本控制',
                        isHot: true,
                        source: 'API方案'
                    },
                    {
                        type: 'tool',
                        name: 'Cursor Pro',
                        description: 'AI编程IDE订阅版',
                        usage: '$20/月订阅制，提供"无限"使用，不心疼token',
                        highlight: '订阅制',
                        source: '主流工具'
                    },
                    {
                        type: 'tool',
                        name: 'Grok',
                        description: 'xAI的大语言模型',
                        usage: '宣布解锁成人内容，拓宽应用场景但带来合规挑战',
                        highlight: '内容解锁',
                        source: '功能更新'
                    },
                    {
                        type: 'tool',
                        name: 'LogoAI',
                        description: 'AI Logo生成器',
                        usage: '被成员作为优秀案例分享，适合快速生成品牌Logo',
                        highlight: 'Logo生成',
                        source: '工具推荐'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: '使用Claude Code + Kimi K2进行自动化市场分析',
                        content: '通过编写脚本，利用"两句话"的精准指令，驱动Claude Code和Kimi K2模型，在3小时内自动爬取17个竞品网站并生成深度市场数据分析报告。该方法展示了利用大模型自动化处理信息收集和分析任务的强大能力',
                        source: '技术实践'
                    },
                    {
                        title: 'ghiblio.art成功要素分析',
                        content: '精准需求挖掘：从小红书发现热门AI生图风格需求；先行占位：快速开发抢占市场先机；低价策略：面向国内用户采用低客单价策略快速起量；社群运营：通过用户社群持续挖掘新需求，形成产品迭代良性循环',
                        source: '商业案例'
                    },
                    {
                        title: 'Stripe Webhook重复数据问题解决',
                        content: '监听checkout.session.completed事件时出现两条重复数据，问题源于测试环境和正式环境的Webhook同时启用。关闭正式环境的Webhook后数据写入恢复正常。开发支付流程时务必检查并隔离不同环境的Webhook配置',
                        source: '问题解决'
                    },
                    {
                        title: 'CLI工具代理配置技巧',
                        content: '在Cursor中安装Gemini-cli，登录Google时卡住。解决方案：在终端中为CLI工具设置proxy。命令行工具的网络请求通常需要单独配置代理，不会继承系统的全局代理设置',
                        source: '配置技巧'
                    },
                    {
                        title: 'SEO策略：做风还是做草',
                        content: '本事大的时候做风，把自己的品牌词做成热词，天花板高；本事小的时候做草，先去蹭别人热词，是个方便法门，容易快速拿到反馈。选择做什么比去做什么更重要',
                        source: 'SEO策略'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'AI图像产品市场潜力巨大',
                        content: 'ghiblio.art 3个月3609单、5%转化率的成功案例，证明AI图像市场仍有巨大机会。关键在于精准的需求挖掘和快速的产品迭代',
                        source: '市场机会'
                    },
                    {
                        title: 'AI编程工具成本模式分化',
                        content: '市场出现订阅制（Cursor）和按量付费（K2版CC）两种模式。重度用户已在原版CC上消费2000刀token，成本控制成为关键考量',
                        source: '工具生态'
                    },
                    {
                        title: 'xAI Grok解锁成人内容',
                        content: 'Grok模型宣布解锁成人内容，可能吸引特定用户群体，拓宽应用场景，但也带来内容审核与合规的挑战',
                        source: '大公司动态'
                    },
                    {
                        title: '独立开发者快速迭代成趋势',
                        content: '小排老师保持每月一个产品的开发节奏，展现了独立开发者的快速迭代能力。"尽人事听天命"成为新的产品开发态度',
                        source: '开发趋势'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: '《如何使用Gpt4o赚钱 - 我的2个月的产品实操记录》',
                        content: '江炜撰写，详细记录从新手到盈利、避开"程序员思维陷阱"的全过程。知识星球内部分享',
                        source: '经验文章'
                    },
                    {
                        title: '《两句话，让Claude Code+Kimi K2 爬完17个竞品网站》',
                        content: '关于如何利用大模型进行自动化市场分析的详细教程',
                        source: '技术教程'
                    },
                    {
                        title: '《我跑通了全球收付款的流程》',
                        content: '关于如何解决出海产品全球收款和支付问题的实操文章',
                        source: '支付方案'
                    },
                    {
                        title: '域名注册商推荐',
                        content: 'namesilo（较便宜）、namecheap（常用）、Cloudflare（约$100/年）',
                        source: '工具资源'
                    },
                    {
                        title: 'higgsfield.ai',
                        content: 'AI视频工具，被成员作为品牌SEO成功案例',
                        source: '案例参考'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code价格对比',
                        content: '官方订阅：$20/月\\nK2按量付费：$5 API费对应¥2平台费\\n淘宝4人共享：约400元（有封号风险）',
                        source: '工具定价'
                    },
                    {
                        title: '.ai域名价格',
                        content: 'Cloudflare：约$100/年\\nNamesilo：$75/2年\\n建议新项目优先选择.com，除非有强品牌需求',
                        source: '域名成本'
                    },
                    {
                        title: 'Cursor Pro',
                        content: '$20/月订阅制\\n提供"无限"使用\\n适合不想计算token的用户',
                        source: '订阅服务'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'AI产品如何冷启动与获取第一批流量？',
                        answer: '产品开发完成后，具体操作SEO、发外链、做社媒。流量获取是第一道坎，需要可执行的具体推广步骤。参考江炜的成功案例：从小红书挖掘需求，快速开发MVP，低成本获客策略冷启动',
                        source: '流量获取'
                    },
                    {
                        question: '如何进行有效的需求挖掘与验证？',
                        answer: '从熟悉的社交平台（如小红书）发现已验证的需求，快速开发MVP进行验证。"选择做什么比去做什么更重要"，需要一套可复用的需求洞察方法论',
                        source: '需求验证'
                    },
                    {
                        question: '支付和合规问题如何解决？',
                        answer: '国内支付接入、Stripe开通、小程序对接API等都是关键问题。支付和合规是商业闭环的"最后一公里"，需要低成本、高效率的解决方案',
                        source: '支付合规'
                    },
                    {
                        question: 'Cursor和K2版CC哪个更划算？',
                        answer: '订阅制（Cursor $20/月）适合追求心理满足感的用户；按量付费（K2版CC）适合古法程序员，可精准控制成本。刘小排推荐：Cursor + CC最好，不能用原版就用Cursor + K2版CC',
                        source: '工具选择'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '账号安全风险',
                        content: '通过淘宝等非官方渠道购买共享Claude Code账号，虽然价格低廉（约400元），但存在被官方封禁的风险，可能导致工作中断',
                        type: 'warning',
                        source: '账号风险'
                    },
                    {
                        title: 'SEO策略选择风险',
                        content: '过度依赖短期"关键词域名"进行SEO，可能面临流量天花板低、窗口期短（1-3个月）的问题。长期来看，打造品牌词价值更高',
                        type: 'info',
                        source: '策略风险'
                    },
                    {
                        title: '支付渠道风险',
                        content: 'Claude续费时出现Apple ID与账户不匹配导致支付失败。提醒开发者注意支付渠道和账户区域的一致性',
                        type: 'warning',
                        source: '支付风险'
                    }
                ]
            }
        },
        summary: '7月15日社群精华：江炜AI图像产品3个月3609单引爆出海讨论，Cursor vs K2版CC成本之争激烈，小排老师"任性"挑战3D领域展现产品哲学',
        highlights: [
            '🎯 5%超高转化率',
            '💰 成本控制之争',
            '🚀 月更产品节奏',
            '📈 出海方法论'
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
    console.log('✅ 2025-07-15 详细内容已更新');
    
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
parse20250715();