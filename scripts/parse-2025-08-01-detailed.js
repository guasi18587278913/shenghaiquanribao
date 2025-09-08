const fs = require('fs');
const path = require('path');

function parse20250801() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-08-01(-03).md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-08-01.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const jsonData = {
        date: '2025-08-01',
        dayOfWeek: '周四',
        title: 'AI日报 - 2025-08-01',
        description: 'Claude Code强势崛起引发社区迁移潮，AI Engineer Pack福利放送获热捧，Obsidian vs Notion笔记软件深度对决',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code (CC) 强势崛起，开发者社区掀起迁移热潮',
                        content: 'Anthropic推出的Claude Code因其强大的代码生成和理解能力，正迅速成为开发者的首选。尽管存在Token消耗快、命令行操作不便等问题，但其卓越的性能让用户愿意"用脚投票"。社群内多人表示正在从Cursor等工具迁移至CC，并积极寻找购买渠道和优化使用体验的方法。',
                        source: '核心内容'
                    },
                    {
                        title: 'AI Engineer Pack 福利放送，Fal.ai $50 免费额度受热捧',
                        content: '社群分享的aiengineerpack.com资源包，特别是其中包含的 fal.ai $50 免费额度，引发了成员的积极领取。讨论集中在领取技巧和避坑指南上，如必须使用GitHub老号登录，无需绑卡即可兑换，这为开发者提供了宝贵的免费算力资源。',
                        source: '群内分享'
                    },
                    {
                        title: '笔记软件深度对决：Obsidian vs. Notion',
                        content: '一场关于最佳笔记软件的讨论深入对比了Obsidian和Notion。Obsidian以其本地存储、Markdown原生、响应速度快和强大的插件生态受到推崇。Notion则因其云同步方便、UI友好、上手简单而受到青睐，但存在网络依赖和笔记增多后变慢的缺点。',
                        source: '社群讨论'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Claude Code Chat (CC Chat)',
                        description: '为Claude Code提供图形用户界面（GUI）的插件',
                        usage: '一键安装，将命令行工具变为类似ChatGPT的对话界面，极大降低了使用门槛',
                        highlight: '新手友好',
                        isHot: true,
                        source: '工具分享'
                    },
                    {
                        type: 'tool',
                        name: 'Fluxkrea.ai',
                        description: '新出现的AI工具',
                        usage: '具体功能未知，但因其新颖性在群内被提及',
                        highlight: '新工具',
                        isNew: true,
                        source: '群内提及'
                    },
                    {
                        type: 'tool',
                        name: 'Wispr Flow',
                        description: '语音输入工具',
                        usage: '被提及作为豆包语音输入的替代品',
                        highlight: '语音输入',
                        source: '工具推荐'
                    },
                    {
                        type: 'tool',
                        name: 'Obsidian',
                        description: '本地优先的Markdown笔记与知识管理工具',
                        usage: '双链功能强大，插件生态丰富，响应速度快，适合深度知识管理',
                        highlight: '知识管理神器',
                        isHot: true,
                        source: '深度对比'
                    },
                    {
                        type: 'tool',
                        name: 'ClawCloud',
                        description: '应用托管服务平台',
                        usage: '提供每月$5免费额度，可一键部署n8n等开源工具',
                        highlight: '免费额度',
                        source: '部署方案'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor → Claude Code 大迁移',
                        content: '用户普遍认为Claude Code在代码处理能力上优于Cursor，尽管Token消耗很快，但性能带来的价值更高。解决支付问题包括：淘宝代购、美区Apple ID礼品卡购买，或联系社群内提供代购服务的成员',
                        source: '迁移经验'
                    },
                    {
                        title: 'Mac端豆包语音输入后台问题解决',
                        content: '当豆包应用窗口未处于前台时，语音转写的文本无法自动插入。解决方案：将豆包的窗口保持打开状态，不要最小化，可以将其放置在另一个不常用的虚拟桌面上',
                        source: '问题解决'
                    },
                    {
                        title: 'Postman长时请求超时解决',
                        content: '使用Postman网页版测试耗时较长的API会遇到30秒超时问题。解决方案：切换使用Postman桌面客户端，其对长时请求的支持更好，没有网页版的超时限制',
                        source: '技术实践'
                    },
                    {
                        title: 'n8n自动化流程部署方案',
                        content: '本地测试：使用Docker Desktop快速部署。云端试用：使用ClawCloud平台，提供每月$5免费额度，可一键部署n8n，适合轻量级应用和学习',
                        source: '部署经验'
                    },
                    {
                        title: 'Craveu.ai商业案例分析',
                        content: '国内创业者创建的两个NSFW AI网站在一年多时间内做到总流量100万/月。成功要素：切入细分赛道，采用组合支付方案（月付Subscribestar，年付直接信用卡）',
                        source: '商业案例'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'Google + Gemini返华传闻辟谣',
                        content: '社群内流传Google服务及Gemini可能回归中国的消息，被迅速证实为谣言。Google官方进行了辟谣。反映了市场对顶级AI服务的强烈期待',
                        source: '大公司动态'
                    },
                    {
                        title: 'Claude Code订阅价格讨论',
                        content: '订阅价格约为$20/月，但有用户表示其价值远超此价，"如果收$2000我也愿意出"。体现了优秀AI工具的真实价值认可',
                        source: '价格分析'
                    },
                    {
                        title: 'AI工程师福利包热度',
                        content: 'AI Engineer Pack包含多项福利，特别是Fal.ai $50额度，部分热门福利已被领完，需尽快领取',
                        source: '行业福利'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'AI Engineer Pack资源包',
                        content: '访问aiengineerpack.com，包含Fal.ai $50额度及其他福利。使用老的GitHub账号登录领取，无需绑卡',
                        source: '资源分享'
                    },
                    {
                        title: '【深海圈】AI产品-分析榜单和竞品（直播回放）',
                        content: 'https://scys.com/activity/documents?id=5505&index=1',
                        source: '教程文档'
                    },
                    {
                        title: '亦仁分享给团队的学习AI指南',
                        content: '【生财精选】https://scys.com/t/BOA7jhvO',
                        source: '学习资源'
                    },
                    {
                        title: 'Query.domains域名查询工具',
                        content: '域名查询和监控工具，在群聊中被提及和截图展示',
                        source: '工具推荐'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code订阅',
                        content: '官方价格：$20/月\\n获取渠道：淘宝代购或美区Apple ID礼品卡\\n注意：支付时IP地址必须纯净且稳定，频繁切换IP会导致封号',
                        source: '价格对比'
                    },
                    {
                        title: 'Kiro免费使用',
                        content: '当前免费，但服务不稳定\\n卡顿是正常现象\\n聊天模式比代码生成模式更稳定',
                        source: '免费工具'
                    },
                    {
                        title: 'Fal.ai免费额度',
                        content: '通过AI Engineer Pack获得$50免费额度\\n使用GitHub老号登录\\n无需绑定信用卡',
                        source: '优惠信息'
                    },
                    {
                        title: 'ClawCloud托管服务',
                        content: '每月$5免费额度\\n适合部署n8n等开源工具\\n一键部署功能',
                        source: '云服务价格'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Kiro使用时经常卡在"working"状态，如何解决？',
                        answer: '这是Kiro免费阶段的正常现象，服务器不稳定。可以取消后重新发起请求。多使用聊天模式，稳定性优于代码编辑模式',
                        source: '技术问答'
                    },
                    {
                        question: '如何成功领取aiengineerpack.com上的fal.ai $50额度？',
                        answer: '使用同一个GitHub账号登录两个平台，最好使用注册时间较长的GitHub老号，不需要绑定信用卡，在fal.ai的credit页面直接输入兑换码',
                        source: '领取技巧'
                    },
                    {
                        question: 'Claude Code如何解决命令行操作不便的问题？',
                        answer: '使用Claude Code Chat (CC Chat)插件，提供GUI界面，一键安装后将命令行变为类似ChatGPT的对话界面',
                        source: '工具使用'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '账号风控与封禁风险',
                        content: '购买海外订阅服务时，保持IP纯净与稳定，避免频繁切换IP（切换2次后Google账号即被封禁），确保账号、IP、支付方式所属地区一致',
                        type: 'warning',
                        source: '风险警示'
                    },
                    {
                        title: '免费工具服务稳定性',
                        content: 'Kiro等免费工具资源有限，卡顿和不稳定是正常现象，需要调整使用预期',
                        type: 'info',
                        source: '使用提醒'
                    },
                    {
                        title: 'Token消耗速度提醒',
                        content: 'Claude Code虽然性能优秀，但Token消耗很快，两次重度使用就会消耗大量额度，需合理规划使用',
                        type: 'info',
                        source: '成本控制'
                    }
                ]
            }
        },
        summary: '8月1日社群精华：Claude Code崛起引发工具迁移潮，AI Engineer Pack福利分享，Obsidian vs Notion深度对比，以及各类实用技巧和风险提醒',
        highlights: [
            '🚀 Claude Code崛起',
            '🎁 AI福利包分享',
            '📝 笔记软件对决',
            '💡 实战技巧分享'
        ]
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-08-01 详细内容已更新');
    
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
parse20250801();