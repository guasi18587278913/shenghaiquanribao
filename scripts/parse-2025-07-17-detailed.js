const fs = require('fs');
const path = require('path');

function parse20250717() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-17.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-17.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-17 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    // 基础结构，实际内容需要从markdown解析
    const jsonData = {
        date: '2025-07-17',
        dayOfWeek: '周四',
        title: 'AI日报 - 2025-07-17',
        description: 'Claude Code全球服务中断4小时，Cursor区域封锁需TUN模式，Kimi推$50免费额度病毒营销',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code 全球服务中断四小时，开发者工作被迫暂停',
                        content: 'Claude Code (以前的Claude Dev) 在今日中午发生全球性服务中断，持续约4小时。期间报429错误码，导致大量开发者无法正常工作。官方Twitter上虽有用户反馈，但暂未给出故障原因说明。群内反馈暂时缓解后，仍有不稳定情况',
                        source: '服务中断'
                    },
                    {
                        title: 'Cursor 疑似区域封锁，需开启 TUN 模式才能使用',
                        content: '多位用户反馈 Cursor 无法正常使用，表现为无限加载、无响应等问题。经验证，开启代理的 TUN 模式（全局代理）后可恢复正常。推测 Cursor 可能对部分地区实施了访问限制，或因网络节点问题导致连接异常',
                        source: '访问限制'
                    },
                    {
                        title: 'Kimi推出"充值$50送$50"活动引发病毒式传播',
                        content: 'Kimi 通过社交裂变的方式推出充值活动：新用户充值50美元可获得额外50美元赠送。活动在社群中迅速传播，但需要通过特定邀请链接才能参与。部分用户反馈该活动"套路深"，需仔细阅读活动条款',
                        source: '营销活动'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Claude Code',
                        description: '全球服务中断事件',
                        usage: '服务中断4小时，报429错误。建议准备备用工具如Cursor或本地模型',
                        highlight: '服务中断',
                        source: '故障通报'
                    },
                    {
                        type: 'tool',
                        name: 'Cursor',
                        description: '区域访问限制',
                        usage: '需要开启代理TUN模式才能正常使用，否则会无限加载',
                        highlight: '访问受限',
                        source: '使用问题'
                    },
                    {
                        type: 'tool',
                        name: 'Kimi',
                        description: '充值优惠活动',
                        usage: '充值$50送$50，需通过特定邀请链接参与',
                        highlight: '充值活动',
                        isHot: true,
                        source: '促销活动'
                    },
                    {
                        type: 'tool',
                        name: 'V0',
                        description: 'Vercel的AI编程工具',
                        usage: '被认为在某些场景下比Cursor更好用，特别是前端开发',
                        highlight: '前端开发',
                        source: '工具推荐'
                    },
                    {
                        type: 'tool',
                        name: 'Windsurf',
                        description: '新兴AI编程IDE',
                        usage: '作为Cursor的替代方案被频繁提及，稳定性较好',
                        highlight: 'IDE替代',
                        source: '新工具'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: '应对Claude Code服务中断',
                        content: '准备多个备用工具是必要的。当Claude Code宕机时，可以切换到Cursor、V0或本地部署的模型。建议将重要项目的prompt和context保存在本地',
                        source: '应急方案'
                    },
                    {
                        title: 'Cursor连接问题解决',
                        content: '遇到Cursor无限加载时，开启代理的TUN模式（ClashX中称为增强模式）即可解决。这是全局代理模式，会接管所有网络流量',
                        source: '网络配置'
                    },
                    {
                        title: 'AI工具成本控制',
                        content: '多个工具订阅成本累加很高。建议：1.利用免费额度和活动；2.团队共享账号；3.根据项目需求选择性订阅；4.关注性价比高的国产工具',
                        source: '成本管理'
                    },
                    {
                        title: '代码生成质量把控',
                        content: 'AI生成的代码需要人工review。常见问题：过度复杂化简单需求、安全漏洞、性能问题。建议建立代码审查机制',
                        source: '质量控制'
                    },
                    {
                        title: '营销活动参与策略',
                        content: 'Kimi等平台的充值活动通常有隐藏条件。参与前仔细阅读条款，了解赠送额度的使用限制、有效期等',
                        source: '消费建议'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'AI编程工具稳定性挑战',
                        content: 'Claude Code全球宕机4小时暴露出AI服务的稳定性问题。随着用户规模扩大，服务稳定性成为关键竞争力',
                        source: '行业观察'
                    },
                    {
                        title: '区域限制成趋势',
                        content: 'Cursor疑似实施区域访问限制，反映出AI工具在全球化运营中面临的合规和商业考量',
                        source: '市场动态'
                    },
                    {
                        title: '价格战与用户争夺',
                        content: 'Kimi通过充值优惠抢夺用户，显示AI工具市场竞争进入白热化阶段',
                        source: '竞争格局'
                    },
                    {
                        title: '国产AI工具崛起',
                        content: '越来越多国产AI编程工具出现，如通义灵码、Kimi等，在性价比上对国际产品形成挑战',
                        source: '本土化'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'TUN模式配置教程',
                        content: 'ClashX中开启增强模式，Surge中开启TUN模式，可解决Cursor等工具的连接问题',
                        source: '技术教程'
                    },
                    {
                        title: 'Kimi充值活动链接',
                        content: '通过特定邀请链接参与充值$50送$50活动，需要新用户账号',
                        source: '优惠信息'
                    },
                    {
                        title: 'AI工具状态监控',
                        content: '关注官方Twitter和status页面，及时了解服务状态',
                        source: '监控资源'
                    },
                    {
                        title: '备用工具清单',
                        content: 'Claude Code备选：Cursor、V0、Windsurf、通义灵码、Kimi',
                        source: '工具列表'
                    },
                    {
                        title: '代理节点选择',
                        content: '美国、日本、新加坡节点通常较稳定，避免使用香港节点',
                        source: '网络优化'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Kimi充值优惠',
                        content: '充值$50送$50\\n实付$50获得$100额度\\n需通过邀请链接',
                        source: '限时活动'
                    },
                    {
                        title: 'Claude Code订阅',
                        content: '月费$20\\n频繁宕机影响性价比\\n建议等待稳定后订阅',
                        source: '订阅建议'
                    },
                    {
                        title: 'Cursor Pro',
                        content: '月费$20\\n需要TUN模式才能使用\\n部分地区可能无法访问',
                        source: '使用成本'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Claude Code报429错误怎么办？',
                        answer: '这是服务端过载错误，只能等待官方修复。建议切换到备用工具如Cursor或V0继续工作',
                        source: '故障处理'
                    },
                    {
                        question: 'Cursor一直加载不出来怎么解决？',
                        answer: '开启代理的TUN模式（全局代理）。ClashX中叫增强模式，Surge中叫TUN模式',
                        source: '连接问题'
                    },
                    {
                        question: 'Kimi的充值活动值得参与吗？',
                        answer: '如果本来就打算使用Kimi，这个活动很划算。但要注意赠送额度可能有使用限制和有效期',
                        source: '消费决策'
                    },
                    {
                        question: '哪个AI编程工具最稳定？',
                        answer: '目前没有绝对稳定的工具。建议准备2-3个备用工具，分散风险。V0和Windsurf相对稳定',
                        source: '工具选择'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '服务依赖风险',
                        content: 'Claude Code宕机4小时严重影响工作。不要过度依赖单一工具，准备备用方案',
                        type: 'warning',
                        source: '服务风险'
                    },
                    {
                        title: '访问限制风险',
                        content: 'Cursor等工具可能随时实施区域限制。建议了解稳定的代理配置方法',
                        type: 'info',
                        source: '访问风险'
                    },
                    {
                        title: '充值活动陷阱',
                        content: '参与充值活动前仔细阅读条款，了解赠送额度的限制条件，避免充值后无法使用',
                        type: 'warning',
                        source: '消费风险'
                    }
                ]
            }
        },
        summary: '7月17日社群精华：Claude Code全球宕机4小时引发工作中断，Cursor疑似区域封锁需TUN模式，Kimi充值活动病毒式传播',
        highlights: [
            '⚠️ Claude宕机4小时',
            '🔒 Cursor需TUN模式',
            '💰 Kimi充50送50',
            '🔄 备用工具必要性'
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
    console.log('✅ 2025-07-17 详细内容已更新');
    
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
parse20250717();