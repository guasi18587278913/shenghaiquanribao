const fs = require('fs');
const path = require('path');

function parse20250718() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-18(-7.20).md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-18.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const jsonData = {
        date: '2025-07-18',
        dayOfWeek: '周五',
        title: 'AI日报 - 2025-07-18',
        description: '新站SEO策略深度讨论，Claude Code封号潮与Kimi K2崛起，江炜4款AI产品实战案例引关注',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: '新站流量增长困境引发SEO策略大讨论',
                        content: '多位新站长反映建站后流量惨淡，引发了关于SEO策略的深度讨论。核心观点认为，新站起量是长期过程（至少3个月），依赖单一关键词远远不够。成功的SEO需要构建关键词矩阵（主、二级、长尾词），并进行大量、持续的外链建设，同时保证网站本身是高质量的MVP，而非"垃圾页"。新词竞品外链数约1K-1.2K，高难度词则需8000条以上外链。外链免费发布通过率仅20-30%',
                        source: 'SEO经验'
                    },
                    {
                        title: 'Claude Code 封号潮与 Kimi K2 的崛起',
                        content: '社区内出现Claude官方账号（尤其是Claude Code）大规模封号且不退款的现象，引发开发者普遍担忧。与此同时，Kimi K2模型作为高性价比的平替方案迅速普及，尤其在Anthropic官方发布Claude Code的Windows客户端后，社区内涌现大量"Claude Code + Kimi K2"的配置教程和讨论。Kimi K2被认为能够平替Claude Code 85%以上的功能。充值¥500的Kimi Tier 1用户反馈，其TPM限制已临时加倍',
                        source: '工具动态'
                    },
                    {
                        title: '从0到1实战案例分享引发社群高度关注',
                        content: '圈友江炜（Johnwayne）半年做出4款AI产品，其图像站ghiblio.art上线不到3个月获3609个付费订单，引发社群热烈反响和学习热情。其即将进行的直播分享预告，收到了超过13个高质量提问，问题覆盖产品选型、流量获取、工作流、团队成本、支付方案等AI产品出海全链路。转化率高达5%',
                        source: '案例分享'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Claude Code 原生支持 Windows',
                        description: 'Anthropic官方发布Windows客户端',
                        usage: '安装过程简化为"一站式安装"，通过单个命令即可完成：npm install -g @anthropic-ai/claude-code，并结合Kimi K2等API进行配置',
                        highlight: 'Windows支持',
                        isNew: true,
                        source: '官方发布'
                    },
                    {
                        type: 'tool',
                        name: 'aicodemirror.com',
                        description: 'Anyrouter替代方案',
                        usage: '由于Anyrouter服务不稳定（疑似被攻击），社区分享的替代品。界面与Anyrouter相似，注册即赠送免费额度（如$150），可作为紧急备用方案',
                        highlight: '免费额度',
                        source: '社区推荐'
                    },
                    {
                        type: 'tool',
                        name: 'code.wenwen-ai.com',
                        description: 'Anyrouter另一替代方案',
                        usage: '做个备用还是很香的，这个安装操作对新手来讲，要比any相对好些',
                        highlight: '新手友好',
                        source: '用户反馈'
                    },
                    {
                        type: 'tool',
                        name: 'uptime-kuma',
                        description: '多网站监控工具',
                        usage: '开源监控工具，可用于监控名下网站的运行情况，并设置警报',
                        highlight: '网站监控',
                        source: '工具推荐'
                    },
                    {
                        type: 'tool',
                        name: 'Kimi K2',
                        description: 'Claude Code平替方案',
                        usage: '能够平替Claude Code 85%以上功能，充值¥500后TPM限制加倍。使用Kimi K2一下午消耗约¥20，性价比高',
                        highlight: '高性价比',
                        isHot: true,
                        source: '平替方案'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'SEO新站起量策略',
                        content: '上一个站至少要3个月左右。如果要和竞品比，至少要上8000条外链。所以上站，不要抢着上，要真的做好了才上。起码是一个完成的MVP，而不是垃圾页',
                        source: 'SEO策略'
                    },
                    {
                        title: '关键词矩阵构建',
                        content: '成功的SEO需要构建关键词矩阵（主、二级、长尾词），并进行大量、持续的外链建设。新词竞品外链数约1K-1.2K，高难度词则需8000条以上外链',
                        source: '关键词策略'
                    },
                    {
                        title: 'Claude Code + Kimi K2配置',
                        content: '开发者普遍转向使用VSCode + Claude Code (CLI) + Kimi K2 API的组合，实现高性价比的编码体验。执行配置命令时，需同时传入API Key和API endpoint',
                        source: '工具配置'
                    },
                    {
                        title: '江炜AI产品实战经验',
                        content: 'ghiblio.art不到3个月获得3609个付费订单，转化率高达5%。半年做出4款AI产品，覆盖产品选型、流量获取、工作流、团队成本、支付方案等全链路',
                        source: '成功案例'
                    },
                    {
                        title: '外链建设实操',
                        content: '外链免费发布通过率仅20-30%，需要大量持续的投入。建议使用多种外链建设方式，包括目录提交、论坛发帖、客座博客等',
                        source: '外链策略'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude官方封号潮',
                        content: 'Claude官方账号大规模封号且不退款，引发开发者普遍担忧。促使开发者寻求更安全的本地化部署方案',
                        source: '平台动态'
                    },
                    {
                        title: 'Kimi K2市场份额上升',
                        content: 'Kimi K2作为高性价比平替方案迅速普及，能平替Claude Code 85%以上功能，成为开发者新选择',
                        source: '市场趋势'
                    },
                    {
                        title: 'AI产品出海成功案例涌现',
                        content: '社区成员成功案例频出，如ghiblio.art 3个月3609订单，显示AI产品出海市场潜力巨大',
                        source: '市场机会'
                    },
                    {
                        title: 'SEO竞争加剧',
                        content: '新站起量难度增大，需要更长时间（至少3个月）和更多资源投入（8000+外链），SEO门槛提高',
                        source: '市场竞争'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code Windows安装',
                        content: 'npm install -g @anthropic-ai/claude-code，一站式安装命令',
                        source: '安装教程'
                    },
                    {
                        title: '《如何使用Gpt4o赚钱 - 我的2个月的产品实操记录》',
                        content: '高频分享文章，显示社区对真实、可复现的成功案例的极度渴望',
                        source: '经验文章'
                    },
                    {
                        title: 'aicodemirror.com',
                        content: 'Anyrouter替代服务，注册送$150免费额度',
                        source: '免费工具'
                    },
                    {
                        title: 'uptime-kuma',
                        content: '开源多网站监控工具，可设置警报',
                        source: '监控工具'
                    },
                    {
                        title: '江炜直播分享预告',
                        content: '4款AI产品实战经验分享，覆盖产品出海全链路',
                        source: '直播活动'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Kimi K2使用成本',
                        content: '充值¥500升级Tier 1\\n一下午消耗约¥20\\n相比Claude Code代理更具性价比',
                        source: '使用成本'
                    },
                    {
                        title: '外链建设成本',
                        content: '免费发布通过率20-30%\\n新词需1K-1.2K外链\\n高难度词需8000+外链',
                        source: 'SEO成本'
                    },
                    {
                        title: 'ghiblio.art商业数据',
                        content: '3个月3609付费订单\\n转化率5%\\n展现AI产品盈利潜力',
                        source: '案例数据'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '新站多久能起量？',
                        answer: '至少需要3个月左右。需要构建关键词矩阵，进行大量外链建设。新词竞品外链数约1K-1.2K，高难度词需8000条以上。不要抢着上，要真的做好了才上',
                        source: 'SEO问题'
                    },
                    {
                        question: 'Claude Code封号怎么办？',
                        answer: '转向使用Kimi K2作为平替方案，能替代85%以上功能。配置VSCode + Claude Code (CLI) + Kimi K2 API组合，性价比更高',
                        source: '工具问题'
                    },
                    {
                        question: '如何配置Claude Code + Kimi K2？',
                        answer: '执行配置命令时，需同时传入API Key和API endpoint。Windows用户可通过npm install -g @anthropic-ai/claude-code一站式安装',
                        source: '配置问题'
                    },
                    {
                        question: 'AI产品如何快速起量？',
                        answer: '参考江炜案例：ghiblio.art 3个月3609订单。关键在于产品选型、流量获取、工作流优化、团队成本控制、支付方案等全链路把控',
                        source: '产品运营'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude账号封禁风险',
                        content: 'Claude官方大规模封号且不退款，建议准备备用方案如Kimi K2，避免影响工作进度',
                        type: 'warning',
                        source: '账号风险'
                    },
                    {
                        title: 'SEO投入产出比风险',
                        content: '新站起量需要大量资源投入（时间3个月+，外链8000+），投入产出比需谨慎评估',
                        type: 'info',
                        source: '投资风险'
                    },
                    {
                        title: 'API服务稳定性风险',
                        content: 'Anyrouter等服务可能不稳定或被攻击，建议准备多个备用方案如aicodemirror.com',
                        type: 'warning',
                        source: '服务风险'
                    }
                ]
            }
        },
        summary: '7月18日社群精华：新站SEO需3个月+8000外链引热议，Claude封号潮促Kimi K2崛起，江炜AI产品3个月3609单成功案例引关注',
        highlights: [
            '📈 SEO策略讨论',
            '🔄 Kimi K2崛起',
            '💰 3609付费订单',
            '⚠️ Claude封号潮'
        ]
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-07-18 详细内容已更新');
    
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
parse20250718();