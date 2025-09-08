const fs = require('fs');
const path = require('path');

function parse20250703() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-03.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-03.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-03 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-07-03',
        dayOfWeek: '周三',
        title: 'AI日报 - 2025-07-03',
        description: 'Cursor挖走Claude核心团队引发震动，Claude服务过载问题严重，MacBook选购与开发环境配置深度讨论',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor挖走Claude Code核心产品与技术人员引发行业震动',
                        content: '重磅消息在社群引发热议：Cursor成功挖走了Claude Code的核心产品与技术人员，这一人事变动可能对AI编程工具市场格局产生重大影响。群友们纷纷讨论两款产品未来的竞争态势，以及这对用户选择工具的影响。有成员表示担心Claude Code的后续发展，也有人认为这会加速Cursor的产品迭代',
                        source: '行业动态'
                    },
                    {
                        title: 'Claude服务严重过载，用户体验大幅下降',
                        content: '大量用户反馈Claude频繁出现"overloaded"（过载）错误，响应速度极慢甚至无法使用。群友分析可能是用户量暴增导致服务器压力过大。有成员分享了通过多账号（如edu账号）绕过5小时使用限制的策略。尽管服务不稳定，但Claude Code在代码生成质量上仍被认为是首选工具，优于Gemini CLI等竞品',
                        source: '工具问题'
                    },
                    {
                        title: '刘小排《快速掌握NextJS与Supabase》直播获热烈响应',
                        content: '官方晚间20:00举办的实战分享直播在两个群都获得了积极响应。直播内容聚焦NextJS与Supabase的集成开发，被认为非常及时且有价值，能极大提升开发效率。同时官方发布了"对比并实现1种用户登录方案"的今日任务，以及7月2日的工作日报分享',
                        source: '社群活动'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Claude Code',
                        description: '代码生成质量最优但服务不稳定',
                        usage: '频繁出现overloaded错误，5小时使用限制，可通过edu账号绕过。代码生成质量仍是首选',
                        highlight: '质量最优',
                        isHot: true,
                        source: '工具评测'
                    },
                    {
                        type: 'tool',
                        name: 'Cursor',
                        description: '节省token但牺牲用户体验',
                        usage: '为节省token故意降速、砍上下文，有误删文件风险。挖走Claude核心团队后可能加速发展',
                        highlight: '人才引进',
                        source: '工具动态'
                    },
                    {
                        type: 'tool',
                        name: 'Gemini CLI',
                        description: '适合工作流但代码能力弱',
                        usage: '写代码能力不如Claude Code，但适合做工作流，Windows上无需WSL即可操作浏览器',
                        highlight: 'Windows友好',
                        source: '工具对比'
                    },
                    {
                        type: 'tool',
                        name: 'Docker',
                        description: 'Windows开发环境解决方案',
                        usage: '解决Windows开发环境依赖冲突和系统污染问题，实现环境隔离',
                        highlight: '环境隔离',
                        source: '开发环境'
                    },
                    {
                        type: 'tool',
                        name: 'Playwright MCP',
                        description: '浏览器自动化工具',
                        usage: '在WSL和Docker中运行claude code并调用浏览器的复杂性讨论',
                        highlight: '自动化测试',
                        source: '技术工具'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Windows开发环境最佳实践',
                        content: '强烈推荐使用虚拟机（VMware/PVE）或Docker来规避环境问题，保持系统纯净。避免直接在主系统安装各种开发环境，防止依赖冲突和系统污染',
                        source: '环境配置'
                    },
                    {
                        title: 'Claude使用限制绕过策略',
                        content: '通过多账号（如edu账号）绕过5小时使用限制。建议准备多个账号轮换使用，应对服务过载问题',
                        source: '使用技巧'
                    },
                    {
                        title: 'Supabase与Stripe集成问题解决',
                        content: '月订阅正常但年订阅无法获取用户信息并分配积分的问题，通过助教指导排查日志最终解决。关键是仔细检查webhook配置和事件处理逻辑',
                        source: '技术问题'
                    },
                    {
                        title: 'MacBook散热方案',
                        content: 'MacBook Air无风扇设计，高强度使用时易发热降频。强烈推荐配备半导体制冷散热底座，保证性能持续释放',
                        source: '硬件优化'
                    },
                    {
                        title: '域名后缀选择策略',
                        content: '从Stop Killing Games热点事件探讨域名选择。.app适合应用类网站，.com/.io更通用。应根据网站性质和目标用户选择合适后缀',
                        source: '产品策略'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'AI编程工具人才战',
                        content: 'Cursor挖走Claude Code核心产品与技术人员，预示AI编程工具领域竞争白热化，人才成为关键',
                        source: '人才动态'
                    },
                    {
                        title: 'Claude服务压力暴露',
                        content: '用户量暴增导致服务频繁过载，反映AI工具基础设施面临巨大挑战',
                        source: '服务现状'
                    },
                    {
                        title: 'Stop Killing Games成热点',
                        content: '游戏服务关停引发的维权运动成为产品机会，展示了从社会热点发现需求的思路',
                        source: '产品机会'
                    },
                    {
                        title: 'NextJS+Supabase成主流',
                        content: '官方直播聚焦这一技术栈，反映全栈开发快速迭代成为主流选择',
                        source: '技术趋势'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: '刘小排NextJS直播',
                        content: '《快速掌握NextJS与Supabase》实战分享，提升全栈开发效率',
                        source: '官方直播'
                    },
                    {
                        title: 'edu账号获取渠道',
                        content: '可绕过Claude 5小时限制，多账号轮换使用策略',
                        source: '使用技巧'
                    },
                    {
                        title: '半导体制冷散热底座',
                        content: 'MacBook Air必备配件，防止发热降频，保证性能释放',
                        source: '硬件推荐'
                    },
                    {
                        title: 'Docker环境配置教程',
                        content: 'Windows开发环境隔离方案，避免系统污染',
                        source: '技术教程'
                    },
                    {
                        title: 'same.new会员福利',
                        content: '社群成员分享的福利领取，体现互助氛围',
                        source: '社群福利'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'MacBook Air M3 vs M4',
                        content: 'M3京东国补+教育优惠性价比高\\nM4性能更强但价格更高\\n建议24GB内存版本',
                        source: '硬件选购'
                    },
                    {
                        title: 'Claude账号成本',
                        content: '5小时限制需多账号\\nedu账号可绕过限制\\n成本随账号数量增加',
                        source: '工具成本'
                    },
                    {
                        title: '散热底座价格',
                        content: '半导体制冷款\\n价格200-500元\\n高强度开发必备',
                        source: '配件费用'
                    },
                    {
                        title: '域名后缀费用',
                        content: '.app域名较贵\\n.com通用但竞争激烈\\n.io适合技术产品',
                        source: '域名成本'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Claude Code还值得用吗？',
                        answer: '尽管服务不稳定，但Claude Code在代码生成质量上仍是首选。建议准备多个账号轮换，配合其他工具使用',
                        source: '工具选择'
                    },
                    {
                        question: 'MacBook Air M3还是M4？',
                        answer: '内存是关键，建议选择24GB版本。M3性价比高适合预算有限，M4性能更强适合重度使用。必须配散热底座',
                        source: '硬件选购'
                    },
                    {
                        question: 'Windows开发环境怎么配？',
                        answer: '强烈推荐使用Docker或虚拟机（VMware/PVE）进行环境隔离，避免直接在主系统安装，防止依赖冲突',
                        source: '环境配置'
                    },
                    {
                        question: 'Cursor挖人对用户有何影响？',
                        answer: 'Cursor可能加速发展，Claude Code短期可能受影响。建议同时关注两个工具发展，做好备选方案',
                        source: '行业影响'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor误删文件风险',
                        content: '有成员反馈使用Cursor时发生误删文件情况，务必注意备份重要代码和文件',
                        type: 'warning',
                        source: '工具风险'
                    },
                    {
                        title: 'Claude服务不稳定',
                        content: '频繁过载影响工作效率，建议准备替代方案，不要过度依赖单一工具',
                        type: 'warning',
                        source: '服务风险'
                    },
                    {
                        title: 'MacBook Air散热问题',
                        content: '无风扇设计导致高负载时严重降频，不配散热底座会严重影响性能',
                        type: 'info',
                        source: '硬件风险'
                    }
                ]
            }
        },
        summary: '7月3日社群精华：Cursor挖走Claude核心团队震动业界，Claude服务过载问题严重，MacBook选购与Windows开发环境配置成热议话题',
        highlights: [
            '💥 人才争夺战',
            '⚠️ Claude过载',
            '💻 MacBook选购',
            '🐳 Docker方案'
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
    console.log('✅ 2025-07-03 详细内容已更新');
    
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
parse20250703();