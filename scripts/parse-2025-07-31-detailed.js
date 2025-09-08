const fs = require('fs');
const path = require('path');

function parse20250731() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-31.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-31.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const jsonData = {
        date: '2025-07-31',
        dayOfWeek: '周三',
        title: 'AI日报 - 2025-07-31',
        description: '网络稳定性问题引发自建VPN讨论，ghiblio.art成功案例分享3个月获3252订单，深海圈黑客马拉松正式启动',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: '网络稳定性成"头号公敌"，自建方案受热捧',
                        content: '群内大量成员反馈访问海外AI服务频繁遇到超时、地域限制等问题。普通机场稳定性下降，讨论焦点转向自建VPN。Vultr服务器成为主流选择，成本约$5/月(服务器)+$10.8/90天(IP)。虽有门槛但稳定性和独享性被认为值得投资',
                        source: '社群讨论'
                    },
                    {
                        title: 'AI图片站ghiblio.art 3个月获3252个付费订单',
                        content: '社区精选案例分享了AI图片生成网站的快速成功路径。产品好用+UI好看，定价同时提供订阅和次数包兼顾国内外用户，提供2-3次免费试用平衡成本和体验。这套组合拳对提升AI产品转化率很有借鉴意义',
                        source: '成功案例'
                    },
                    {
                        title: '【深海圈】线上黑客马拉松启动，点燃实战热情',
                        content: '为期两个月的学习期结束后，社区发起第一期线上黑客马拉松。活动设置丰厚奖励(最高1颗龙珠)，产品研发期7月31日至8月17日，路演与评审期8月18日至8月21日。激发创造力促进成员合作交流',
                        source: '官方活动'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'NorthStar Buddy',
                        description: '为独立开发者和i人设计的项目管理与激励工具',
                        usage: '通过设定目标、拆解指标、记录进度日志维持项目动力。AI提供个性化反馈和心理按摩，量化每日工作贡献提供即时正反馈',
                        highlight: '心理按摩',
                        isNew: true,
                        source: 'northstarbuddy.app'
                    },
                    {
                        type: 'tool',
                        name: 'Claude Code Agent功能',
                        description: '内置强大的Agent构建引导功能',
                        usage: '无需复杂提示词工程，输入/agent命令即可获得分步指导，极大降低创建AI Agent门槛',
                        highlight: 'Agent引导',
                        isHot: true,
                        source: '新功能发布'
                    },
                    {
                        type: 'tool',
                        name: 'Super Claude/bmadcode',
                        description: 'AI代码生成工具',
                        usage: '倾向于过度工程化，会为简单缓存系统设计复杂工厂方法。更适合多人协作复杂项目，对小型项目可能过于繁琐',
                        highlight: '复杂项目适用',
                        source: '用户体验'
                    },
                    {
                        type: 'tool',
                        name: 'dounai.pro',
                        description: 'Claude API中转服务',
                        usage: '稳定的Claude API中转服务，月费￥150-300',
                        highlight: 'API中转',
                        source: '服务推荐'
                    },
                    {
                        type: 'tool',
                        name: 'AITDK',
                        description: '网站流量、关键词分析工具',
                        usage: '分析竞品网站流量和SEO关键词，有免费和付费版本',
                        highlight: '竞品分析',
                        source: '工具推荐'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor地域限制问题解决',
                        content: '遇到"This model provider doesn\'t serve your region"错误时，在Cursor设置中找到Network，将http/2切换为http/1.1即可解决',
                        source: '技术技巧'
                    },
                    {
                        title: 'NSFW内容审查机制构建',
                        content: '不应单纯依赖提示词过滤NSFW内容，更可靠的方法是引入专门AI模型对生成结果打分。设定NSFW分数阈值，超过阈值自动拦截，比关键词过滤更精准',
                        source: '技术实践'
                    },
                    {
                        title: 'ghiblio.art商业化成功要素',
                        content: '产品力：核心功能好用UI美观。定价灵活：同时提供订阅制和按次付费包。体验与成本平衡：2-3次免费试用。好产品+混合定价+有限免费试用模式值得借鉴',
                        source: '商业案例'
                    },
                    {
                        title: '自建VPN稳定方案',
                        content: '使用Vultr等VPS自建网络代理，成本约$5/月服务器+$10.8/90天IP。虽有技术门槛但能获得稳定独享的网络环境，适合需要频繁访问海外AI服务的开发者',
                        source: '网络方案'
                    },
                    {
                        title: '竞品分析的局限性',
                        content: '99.9%情况下无法准确分析网站使用的具体AI模型。头部应用如Pika使用自研模型，不存在外部API调用。需依靠广泛行业信息而非技术分析',
                        source: '经验分享'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'Pika Labs使用自研模型',
                        content: '群内讨论确认，视频生成工具Pika使用其自研模型而非调用第三方API。这解释了其视频效果的独特性和流畅性。提醒开发者头部AIGC应用可能拥有自研模型壁垒',
                        source: '大公司动态'
                    },
                    {
                        title: 'WildCard平台已跑路',
                        content: 'WildCard虚拟卡平台确认跑路，虚拟卡风险增高。建议立即停止使用并寻找替代方案，如Apple礼品卡或书虫AI等代充服务',
                        source: '风险警示'
                    },
                    {
                        title: '深海圈黑客马拉松启动',
                        content: '第一期线上黑客马拉松正式启动，7月31日-8月17日产品研发，8月18日-21日路演评审。最高奖励1颗龙珠，激发学员创造力和合作',
                        source: '社区活动'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: '一篇文章九千字带你学会如何用AITDK来分析网站',
                        content: '王珣撰写的深度教程，详细介绍如何使用AITDK工具分析竞品网站。适合AI产品经理、独立开发者、市场运营人员。链接：https://t.zsxq.com/A26ZF',
                        source: '教程文档'
                    },
                    {
                        title: '自建稳定网络环境流程',
                        content: '详细介绍如何使用Vultr等VPS自建网络代理的教程，解决社区核心痛点。链接：https://scys.com/articleDetail/xq_topic/5125828518555444',
                        source: '技术教程'
                    },
                    {
                        title: 'Lenny\'s Product Pass更新',
                        content: '更新了福利，之前领取过的用户可再次领取，新增多个SaaS产品年费会员兑换资格。访问：https://lennysproductpass.com/',
                        source: '优惠信息'
                    },
                    {
                        title: 'gemini-cli命令行工具',
                        content: '命令行调用Gemini的工具，免费额度高，适合开发测试使用。可在GitHub获取',
                        source: '工具推荐'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'GPT/Claude订阅支付方案',
                        content: '信用卡支付(招行VISA失败率高)\\n书虫AI代充(亲测可用)\\nApple礼品卡(手续费约25%)\\n注意：WildCard已跑路，虚拟卡风险增高',
                        source: '支付渠道'
                    },
                    {
                        title: 'Cursor Connect定价',
                        content: '原价$20/月现已涨价\\n$100刀套餐如果只用Sonnet模型\\n对于日常使用基本足够',
                        source: '工具价格'
                    },
                    {
                        title: 'DeepL API价格对比',
                        content: '官方：$20/百万字符\\n国内聚合服务商：¥60/百万字符\\n国内服务商价格优势巨大，选择在美国有部署节点的服务商可保证速度',
                        source: '价格对比'
                    },
                    {
                        title: '自建VPN成本',
                        content: 'Vultr服务器：$5/月\\n独立IP：$10.8/90天\\n总成本约$8/月，获得稳定独享网络环境',
                        source: '网络成本'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '查到某个关键词难度不高(<10)，但已有多个网站满足需求，还值得做吗？',
                        answer: '别人做没做不重要。你唯一需要判断的是：你做了之后能不能通过你的方法(产品、营销、渠道)拿到用户？竞争的存在证明了需求的真实性，关键在于你是否有差异化策略',
                        source: '刘小排'
                    },
                    {
                        question: '如何分析一个网站(如Pika)调用了哪个AI模型API？',
                        answer: '99.9%的情况下无法准确分析。除非官方主动公布，否则通过技术手段很难探知其后端调用的具体模型。许多头部应用使用自研模型，不存在外部API调用的问题',
                        source: '技术问答'
                    },
                    {
                        question: 'Cursor提示"This model provider doesn\'t serve your region"怎么办？',
                        answer: '在Cursor的设置中找到Network(网络设置)，将http/2切换为http/1.1即可解决。此问题与网络协议有关',
                        source: '问题解决'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '支付渠道与账号封禁风险',
                        content: 'WildCard平台已确认跑路，请立刻停止使用。其他虚拟信用卡平台风险也在增加。探索稳定渠道：Apple礼品卡(成本高)、书虫AI等代充服务(需判断信誉)',
                        type: 'warning',
                        source: '风险警示'
                    },
                    {
                        title: '网络稳定性影响开发效率',
                        content: '普通机场(VPN服务商)稳定性普遍下降，频繁超时和地域限制严重影响开发。建议考虑自建VPN方案，虽有技术门槛但长期稳定',
                        type: 'info',
                        source: '网络问题'
                    },
                    {
                        title: '过度工程化风险',
                        content: 'Super Claude/bmadcode等工具倾向于过度工程化，为简单功能设计复杂架构。小型项目应谨慎使用，避免增加不必要的复杂性',
                        type: 'info',
                        source: '工具选择'
                    }
                ]
            }
        },
        summary: '7月31日社群精华：网络稳定性问题催生自建VPN热潮，ghiblio.art成功案例分享，深海圈黑客马拉松启动，以及各类实用工具和风险提醒',
        highlights: [
            '🌐 自建VPN方案',
            '🎨 AI图片站成功案例',
            '🏆 黑客马拉松启动',
            '⚠️ WildCard跑路警示'
        ]
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-07-31 详细内容已更新');
    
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
parse20250731();