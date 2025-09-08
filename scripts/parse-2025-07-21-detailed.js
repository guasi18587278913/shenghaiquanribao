const fs = require('fs');
const path = require('path');

function parse20250721() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-21.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-21.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const jsonData = {
        date: '2025-07-21',
        dayOfWeek: '周日',
        title: 'AI日报 - 2025-07-21',
        description: 'Claude API大面积拥堵Sonnet模型瘫痪，AI编程工具三强争霸，英国公司注册1天搞定攻略',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude API 大面积拥堵，Sonnet 模型成重灾区',
                        content: '今日下午4-6点（北京时间），大量用户反馈 Claude API 出现严重拥堵，频繁返回 529 Overloaded 错误。经社群成员测试发现，问题主要集中在 Claude 3.5 Sonnet 模型，而 Opus 模型则基本正常。该问题影响了所有接入 Claude API 的下游应用，包括 Cursor, Kiro 等AI编程工具',
                        source: '服务状态'
                    },
                    {
                        title: 'AI 编程助理大讨论：Cursor、Kiro、Trae 2.0 之争',
                        content: '社群就主流AI编程工具展开激烈讨论。Cursor因其精准的行级代码操作能力仍受部分用户青睐，但其额度限制和模型稳定性问题劝退了部分用户。Kiro被视为有力的竞争者，速度和体验有所提升，但未推出付费版导致其未来不确定。新发布的Trae 2.0因功能与Kiro高度相似，被部分用户认为是"抄袭"',
                        source: '工具对比'
                    },
                    {
                        title: '出海实战：1天完成英国公司注册，成本与流程全解析',
                        content: '群友分享了通过淘宝代理服务，在一天内成功注册英国公司的实战经验。首次注册成本约1200元，次年维护费用（年审+地址托管）约1259元。该方法为希望快速搭建海外主体以解决支付、上架等问题的AI开发者提供了极具性价比和效率的方案',
                        source: '出海经验'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Trae 2.0',
                        description: 'Solo Developer的终极武器',
                        usage: '通过AI Agent能力，将全栈程序员的工作流自动化，抢占开发者工具市场',
                        highlight: 'AI Agent开发',
                        isNew: true,
                        source: '新品发布'
                    },
                    {
                        type: 'tool',
                        name: 'Frederick AI',
                        description: '针对印度市场的AI创业工具',
                        usage: '提供商业策划、内容生成等服务，月增访问量高达310万，是研究新兴市场AI产品增长的绝佳案例',
                        highlight: '新兴市场',
                        isHot: true,
                        source: '增长案例'
                    },
                    {
                        type: 'tool',
                        name: 'Cursor',
                        description: '精准的行级代码操作工具',
                        usage: '可指定行进行交互，微调UI等小需求响应快，操作精准。但额度限制严格，模型依赖Claude导致高峰期不稳定',
                        highlight: '精准操作',
                        source: '工具评测'
                    },
                    {
                        type: 'tool',
                        name: 'Kiro (Claude Code)',
                        description: 'Cursor的有力替代品',
                        usage: '体验和速度有提升，但免费导致服务器不稳定，高峰期（下午4-6点）同样会歇菜',
                        highlight: '免费替代',
                        source: '工具对比'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: '英国公司注册1天完成攻略',
                        content: '通过淘宝代理服务，一天内成功注册英国公司。首次注册成本约1200元，次年维护费用（年审+地址托管）约1259元。为AI开发者快速搭建海外主体提供了极具性价比的方案',
                        source: '出海实战'
                    },
                    {
                        title: 'Claude API 529错误解决方案',
                        content: '错峰使用：避开北京时间下午4-6点的高峰期。切换模型：将模型从Claude 3.5 Sonnet切换到Claude 3 Opus。API服务拥堵时，问题可能出在具体模型而非整个服务',
                        source: '问题解决'
                    },
                    {
                        title: 'AI编程工具选型策略',
                        content: 'Cursor适合需要精准行级操作的场景，Kiro适合追求免费和速度的用户。开发者期待Kiro推出稳定的付费版以完全替代Cursor。目前许多人采用两者结合或错峰使用的方式',
                        source: '工具选择'
                    },
                    {
                        title: '复杂设计图转HTML方案',
                        content: '对于包含17张表、大量图片的复杂设计图，推荐使用最新的AI Agent工具，这类工具宣称能够"口喷生成自带后台的网站"，对"图生代码"的复杂任务有较好的支持',
                        source: '技术方案'
                    },
                    {
                        title: '海外公司后续银行开户',
                        content: '注册英国公司后，社群分享了详细的银行开户教程文档，帮助完成支付渠道的搭建',
                        source: '配套服务'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude服务稳定性危机',
                        content: 'Claude API在高峰期频繁出现529 Overloaded错误，Sonnet模型成重灾区，影响所有下游应用。反映出AI服务在规模化后的稳定性挑战',
                        source: '服务质量'
                    },
                    {
                        title: 'AI编程工具市场白热化',
                        content: 'Cursor、Kiro、Trae 2.0三强争霸，功能同质化严重。Trae 2.0被指抄袭Kiro，市场竞争进入贴身肉搏阶段',
                        source: '市场竞争'
                    },
                    {
                        title: '印度AI市场爆发',
                        content: 'Frederick AI针对印度市场，月增访问量310万，展现新兴市场AI产品的巨大潜力',
                        source: '市场机会'
                    },
                    {
                        title: '出海基础设施完善',
                        content: '英国公司注册可1天完成，成本仅1200元，海外主体搭建门槛大幅降低',
                        source: '基础设施'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: '英国公司注册服务',
                        content: '淘宝代理，1天完成，首年1200元，次年维护1259元',
                        source: '公司注册'
                    },
                    {
                        title: '《Trae 2.0重磅发布！Solo正在抢走全栈程序员的饭碗..》',
                        content: '详细介绍Trae 2.0的AI Agent能力和全栈自动化功能',
                        source: '文章分享'
                    },
                    {
                        title: '《Frederick AI深度拆解：月增310万访问量！》',
                        content: '分析印度市场AI产品的增长策略和商业模式',
                        source: '案例分析'
                    },
                    {
                        title: '海外银行开户教程',
                        content: '社群分享的英国公司银行开户完整流程文档',
                        source: '教程文档'
                    },
                    {
                        title: 'Claude API状态监控',
                        content: '建议关注官方状态页，了解服务可用性和模型状态',
                        source: '监控工具'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: '英国公司注册成本',
                        content: '首年注册：约1200元\\n次年维护：1259元（年审+地址托管）\\n性价比极高的海外主体方案',
                        source: '公司成本'
                    },
                    {
                        title: 'AI编程工具对比',
                        content: 'Cursor：收费，额度限制严格\\nKiro：免费，但服务不稳定\\nTrae 2.0：定价待定',
                        source: '工具定价'
                    },
                    {
                        title: 'Claude API使用成本',
                        content: 'Sonnet模型：高峰期不可用\\nOpus模型：正常但成本更高\\n建议错峰使用节省成本',
                        source: 'API成本'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '这段时间Claude API为什么总是529错误？',
                        answer: '下午4-6点是高峰期，Sonnet模型严重拥堵。建议错峰使用或切换到Opus模型。这段时间建议大家睡午觉，错峰使用',
                        source: '服务问题'
                    },
                    {
                        question: 'Cursor和Kiro哪个更好用？',
                        answer: 'Cursor只不过最近太抠了，容易用完额度，但本身是好产品，精准操作强。Kiro如果能收费就很好，速度快但免费版不稳定。建议两者结合使用',
                        source: '工具选择'
                    },
                    {
                        question: '注册英国公司真的只要1天吗？',
                        answer: '是的，通过淘宝代理服务，昨天申请今天就下来了，速度真快。首年1200元，次年维护1259元，非常划算',
                        source: '公司注册'
                    },
                    {
                        question: 'Trae 2.0是不是抄袭Kiro？',
                        answer: '社群有用户认为"trae2.0把kiro抄了"，功能高度相似。但也有观点认为"卖铲子的，不要沉迷于用什么工具挖金子"',
                        source: '产品讨论'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude API稳定性风险',
                        content: '每日下午4-6点高峰期，Sonnet模型基本不可用，影响所有依赖Claude的工具。建议准备备用方案或错峰使用',
                        type: 'warning',
                        source: '服务风险'
                    },
                    {
                        title: '免费工具不稳定风险',
                        content: 'Kiro等免费工具因缺乏盈利模式，服务稳定性无法保证。高峰期容易"歇菜"，影响工作进度',
                        type: 'info',
                        source: '工具风险'
                    },
                    {
                        title: '海外公司合规风险',
                        content: '虽然注册英国公司简单快速，但后续税务、合规等问题需要专业指导，避免违规风险',
                        type: 'warning',
                        source: '合规提醒'
                    }
                ]
            }
        },
        summary: '7月21日社群精华：Claude API大面积瘫痪引发工具选择讨论，英国公司1天注册攻略分享，AI编程工具三强混战',
        highlights: [
            '⚠️ Claude API瘫痪',
            '🔧 三强工具对比',
            '🌍 英国公司速成',
            '📈 印度市场爆发'
        ]
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-07-21 详细内容已更新');
    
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
parse20250721();