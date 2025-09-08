const fs = require('fs');
const path = require('path');

function parse20250701() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-01.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-01.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-01 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-07-01',
        dayOfWeek: '周一',
        title: 'AI日报 - 2025-07-01',
        description: '线下交流组局热潮，Cursor开发安全问题深度讨论，Stripe支付风控经验分享',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: '全国多地掀起线下交流组局热潮',
                        content: '长沙、郑州、杭州、广州、上海、太原、义乌等多地成员纷纷响应组织线下交流活动。社群提供统一组局入口（生财），反映出成员对深度连接和经验互通的强烈需求。普遍认为线下交流能有效打开思路，解决开发卡点，鼓励成员积极参与组局',
                        source: '社群活动'
                    },
                    {
                        title: 'Cursor代码安全引发广泛担忧与深入讨论',
                        content: 'Cursor作为核心开发工具，其稳定性（未响应/卡死）、性能（速度慢）、计费和安全问题被频繁提及。重点关注使用Cursor开发公司项目的代码安全与隐私问题，存在代码数据泄露风险。对于敏感项目，建议采用私有化部署的大模型（如Qwen）或使用隐私模式',
                        source: '工具安全'
                    },
                    {
                        title: 'Stripe支付风控惨痛教训：黑卡盗刷导致封号',
                        content: '成员分享被黑卡盗刷导致Stripe封号的惨痛经历，强调多准备收款账号和理解支付渠道风控规则的重要性。被Stripe拦截的高风险支付不应视为损失，而是成功规避了欺诈风险。建议信任其风控系统，无需手动拉黑用户，同时准备Paddle、Creem等备选方案',
                        source: '支付风控'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Cursor',
                        description: '核心AI编程工具但问题频发',
                        usage: '稳定性问题（未响应/卡死）、性能问题（速度慢）、代码隐私安全风险。解决方案：重启、检查系统资源、清理项目缓存',
                        highlight: '安全风险',
                        source: '工具问题'
                    },
                    {
                        type: 'tool',
                        name: 'Dokploy',
                        description: '私有化部署解决方案',
                        usage: '推荐用于私有化部署，解决代码安全问题，替代Vercel的自部署选择',
                        highlight: '私有部署',
                        isHot: true,
                        source: '部署工具'
                    },
                    {
                        type: 'tool',
                        name: 'Stripe',
                        description: '主流支付渠道但风控严格',
                        usage: '高风控机制，识别和处理潜在欺诈支付/黑卡。被拦截不是损失而是保护',
                        highlight: '风控严格',
                        source: '支付工具'
                    },
                    {
                        type: 'tool',
                        name: 'Paddle',
                        description: 'Stripe替代支付方案',
                        usage: '作为Stripe备选，但存在Content-Security-Policy报错等技术问题',
                        highlight: '备选支付',
                        source: '支付方案'
                    },
                    {
                        type: 'tool',
                        name: 'Qwen',
                        description: '私有化大模型方案',
                        usage: '用于敏感项目的私有化部署，避免代码泄露风险',
                        highlight: '私有模型',
                        source: 'AI模型'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Google Cloud免费额度获取',
                        content: '推荐使用招行VISA卡成功绑定Google Cloud获取免费额度。国内发行的全币种VISA卡可用',
                        source: '云服务'
                    },
                    {
                        title: 'Claude订阅防封策略',
                        content: '通过美区Google Play绑定虚拟卡（如Wildcard）进行订阅，确保账号、IP、支付地区三者统一，可有效降低封号风险',
                        source: '订阅技巧'
                    },
                    {
                        title: 'MacBook选购标准',
                        content: '开发需求建议内存至少16GB，预算充足则上24GB+1TB，屏幕尺寸偏好15寸以获得更好体验。M4芯片值得考虑',
                        source: '硬件选择'
                    },
                    {
                        title: 'Stripe风控应对经验',
                        content: '被拦截的高风险支付是成功规避欺诈。应信任风控系统，无需手动拉黑。准备多个收款账号，深入了解各平台风控逻辑',
                        source: '支付经验'
                    },
                    {
                        title: 'Vultr和RackNerd服务器问题',
                        content: '服务器稳定性问题被多次提及，推荐Dokploy用于私有化部署，寻求更优基础设施解决方案',
                        source: '服务器'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: '线下交流需求爆发',
                        content: '全国多地成员自发组织线下活动，反映AI开发者对深度交流和经验分享的强烈需求',
                        source: '社群趋势'
                    },
                    {
                        title: '代码安全成核心关切',
                        content: '云端AI工具的代码泄露风险引发广泛担忧，私有化部署需求增长',
                        source: '安全趋势'
                    },
                    {
                        title: '支付渠道多样化趋势',
                        content: '单一支付渠道风险高，Stripe+Paddle+Creem等多渠道组合成为主流',
                        source: '支付生态'
                    },
                    {
                        title: '教育邮箱资源紧俏',
                        content: 'ASU.edu等教育邮箱成为获取各类优惠的重要资源，自己申请比购买更可靠',
                        source: '资源获取'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: '线下组局统一入口',
                        content: 'https://scys.com/meeti 生财提供的统一组局平台',
                        source: '社群资源'
                    },
                    {
                        title: 'CodeSharing邀请码分享站',
                        content: '群友开发的邀请码分享平台，方便资源共享',
                        source: '工具分享'
                    },
                    {
                        title: 'ASU.edu教育邮箱申请',
                        content: '推荐自己申请ASU教育邮箱，比购买更安全可靠',
                        source: '邮箱资源'
                    },
                    {
                        title: '产品0-1后运营文章',
                        content: '助教分享的深度文章，关于产品从0到1后如何运营',
                        source: '运营资料'
                    },
                    {
                        title: 'Wildcard虚拟卡',
                        content: '用于Claude等海外服务订阅的虚拟卡服务',
                        source: '支付工具'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'MacBook配置价格',
                        content: '基础版16GB内存\\n推荐24GB+1TB\\nM4芯片15寸屏幕',
                        source: '硬件价格'
                    },
                    {
                        title: 'Google Cloud免费额度',
                        content: '新用户免费额度\\n招行VISA卡可绑定\\n需要全币种信用卡',
                        source: '云服务'
                    },
                    {
                        title: 'Claude订阅费用',
                        content: '通过Google Play订阅\\nWildcard虚拟卡支付\\n美区账号更稳定',
                        source: '订阅费用'
                    },
                    {
                        title: '支付渠道费率',
                        content: 'Stripe标准费率\\nPaddle备选方案\\nCreem新选择',
                        source: '支付成本'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Cursor开发公司项目安全吗？',
                        answer: '存在代码数据泄露风险。敏感项目应采用私有化部署的大模型（如Qwen）或使用隐私模式。云端AI工具不适合商业敏感项目',
                        source: '安全问题'
                    },
                    {
                        question: '如何避免Stripe封号？',
                        answer: '准备多个收款账号，理解风控规则，信任其风控系统。被拦截的支付是避免欺诈，不要手动拉黑用户',
                        source: '支付问题'
                    },
                    {
                        question: 'MacBook买什么配置？',
                        answer: '开发需求至少16GB内存，推荐24GB+1TB。M4芯片性价比高，15寸屏幕体验更好',
                        source: '硬件选择'
                    },
                    {
                        question: '如何组织线下交流？',
                        answer: '使用生财统一入口https://scys.com/meeti，已有长沙、郑州、杭州等多地响应',
                        source: '社群活动'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor代码泄露风险',
                        content: '使用云端AI工具开发商业项目存在严重代码泄露风险，务必评估项目敏感度',
                        type: 'warning',
                        source: '安全风险'
                    },
                    {
                        title: 'Stripe黑卡盗刷风险',
                        content: '黑卡支付可能导致账号封禁和资金冻结，需要多账号备份和风控理解',
                        type: 'warning',
                        source: '支付风险'
                    },
                    {
                        title: '服务器稳定性问题',
                        content: 'Vultr和RackNerd存在稳定性问题，建议选择更稳定的服务商或私有化部署方案',
                        type: 'info',
                        source: '技术风险'
                    }
                ]
            }
        },
        summary: '7月1日社群精华：全国多地掀起线下交流热潮，Cursor代码安全问题引发深度讨论，Stripe支付风控经验惨痛分享',
        highlights: [
            '🤝 线下组局',
            '🔒 代码安全',
            '💳 支付风控',
            '🏃 全国响应'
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
    console.log('✅ 2025-07-01 详细内容已更新');
    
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
parse20250701();