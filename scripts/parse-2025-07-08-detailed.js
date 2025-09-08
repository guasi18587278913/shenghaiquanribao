const fs = require('fs');
const path = require('path');

function parse20250708() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-08.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-08.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-08 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-07-08',
        dayOfWeek: '周一',
        title: 'AI日报 - 2025-07-08',
        description: 'AI编程助手三国杀Augment挑战Cursor，AI游牧民族现象突显忠诚度危机，社区呼吁新手成功经验分享',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'AI编程助手"三国杀"：新秀Augment挑战Cursor与Claude Code',
                        content: '社区成员对AI编程工具展开激烈讨论。新工具Augment因其稳定的上下文管理、精确的代码修改及透明的执行过程获得高度评价，被认为是近期表现不佳的Cursor的有力替代品。同时，关于Claude Code的讨论则集中在其API中转服务的潜在风险上。Augment提供14天免费试用，Cursor更新至1.2版本后性能有所改善',
                        source: '工具竞争'
                    },
                    {
                        title: '行业洞察："AI游牧民族"现象突显用户忠诚度危机',
                        content: '成员分享深度思考，指出用户在AI时代如同"游牧民族"，不断从一个产品迁移到另一个，追求更高效、更专精的解决方案。通用大模型（如Deepseek）在新鲜感过后，若未能无缝融入工作流，用户会转向"小而美"的垂直工具（如沉浸式翻译、Glasp）。Deepseek的流量和用户活跃度呈双双下滑趋势',
                        source: '行业洞察'
                    },
                    {
                        title: '社区呼声：渴望来自实战一线的"新手"成功经验分享',
                        content: '多位成员表达了在产品开发完成后，面临流量获取和推广的共同困境。社区强烈呼吁，希望邀请已取得初步成果（从0到0.1）的新手成员进行直播分享，认为从纯小白视角出发的经验对其他新入局者更具参考价值和可操作性。该提议获得了超过10名成员的"+1"支持',
                        source: '社区需求'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Augment',
                        description: '企业级AI编程助手',
                        usage: '底层调用Claude API，在上下文理解、代码修改精确度和流程透明性方面表现出色。14天免费试用，处理复杂任务成功率高于Claude Code',
                        highlight: '超越Cursor',
                        isNew: true,
                        isHot: true,
                        source: '新工具崛起'
                    },
                    {
                        type: 'tool',
                        name: 'Cursor 1.2版',
                        description: '性能改善版本',
                        usage: '最新1.2版本性能有所改善，"比昨天聪明些了"，但仍存在网络中断、计费不透明等问题',
                        highlight: '版本更新',
                        source: '工具更新'
                    },
                    {
                        type: 'tool',
                        name: 'claude-code-router',
                        description: 'API中转项目',
                        usage: 'GitHub项目，可将Deepseek等低成本模型冒充Claude Code，提醒用户警惕低价服务',
                        highlight: '风险警示',
                        source: '技术揭秘'
                    },
                    {
                        type: 'tool',
                        name: '沉浸式翻译',
                        description: '垂直翻译工具',
                        usage: '小而美的垂直工具代表，相比通用大模型更专精，用户黏性更高',
                        highlight: '垂直工具',
                        source: '工具趋势'
                    },
                    {
                        type: 'tool',
                        name: 'Glasp',
                        description: '知识管理工具',
                        usage: '专注于网页高亮和笔记的垂直工具，体现"小而美"产品的生存之道',
                        highlight: '专精工具',
                        source: '垂直产品'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor卡死问题解决',
                        content: '不要在聊天界面执行命令，尤其是服务类命令。应手动复制AI生成的命令，在IDE的终端（Terminal）中直接运行。AI编程助手的UI交互层可能存在与操作系统或项目环境的兼容性问题',
                        source: '问题解决'
                    },
                    {
                        title: '宝塔面板Next.js幽灵缓存解决',
                        content: '耗时三四天排查，浏览器持续请求服务器上不存在的JS文件。解决方案：在Nginx配置文件中禁用代理缓存，添加proxy_no_cache 1和proxy_cache_bypass 1',
                        source: '部署经验'
                    },
                    {
                        title: 'Augment vs Cursor实战对比',
                        content: '同样的提示词，昨天claude code失败了，今天augment成功了。augment修改的过程比较透明，步骤更清晰。今天试用了augment，感觉比近期拉胯的cursor好多了，上下文到位，也不会瞎改',
                        source: '工具对比'
                    },
                    {
                        title: 'API中转服务识别技巧',
                        content: '市面上部分低价Claude Code服务可能通过API中转，使用Deepseek等低成本模型冒充，效果差异巨大。可通过claude-code-router项目了解技术原理，谨慎选择服务',
                        source: '防骗技巧'
                    },
                    {
                        title: '从0到0.1的突破经验',
                        content: '社区强烈需求：新手拿到结果的圈友分享，站在纯小白的角度讲解对事情的理解，怎么样从零突破到0.1，比大佬分享对新手帮助更有效',
                        source: '成长路径'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'AI游牧民族现象',
                        content: '用户对工具类产品几乎没有忠诚度可言，像游牧民族般逐水草而居。能用和绝对好用之间存在巨大鸿沟，不信任感累积导致索性不用',
                        source: '用户行为'
                    },
                    {
                        title: 'Deepseek流量下滑',
                        content: '有数据显示Deepseek的流量和用户活跃度呈双双下滑趋势。通用大模型新鲜感过后，若未能无缝融入工作流，用户会转向垂直工具',
                        source: '市场数据'
                    },
                    {
                        title: '垂直工具崛起',
                        content: '小而美的垂直工具（如沉浸式翻译、Glasp）相比通用大模型更受欢迎，专精化成为AI工具生存之道',
                        source: '产品趋势'
                    },
                    {
                        title: 'AI编程助手市场洗牌',
                        content: 'Augment作为新秀强势挑战Cursor和Claude Code，市场格局可能重新洗牌。用户更看重稳定性、透明度和实际效果',
                        source: '市场动态'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Augment 14天免费试用',
                        content: '企业级AI编程助手，可直接注册体验，在上下文理解和代码修改方面表现优秀',
                        source: '免费资源'
                    },
                    {
                        title: 'claude-code-router项目',
                        content: 'GitHub开源项目，展示API中转技术原理，帮助识别伪装服务',
                        source: '技术资源'
                    },
                    {
                        title: 'Nginx缓存配置方案',
                        content: 'proxy_no_cache 1; proxy_cache_bypass 1; 解决Next.js幽灵缓存问题',
                        source: '配置方案'
                    },
                    {
                        title: 'Cursor 1.2版本更新',
                        content: '最新版本性能改善，建议更新体验',
                        source: '工具更新'
                    },
                    {
                        title: '新手成功经验分享需求',
                        content: '社区呼吁从0到0.1的实战经验分享，获得10+成员支持',
                        source: '社区资源'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Augment定价',
                        content: '14天免费试用\\n后续定价待公布\\n底层调用Claude API',
                        source: '工具定价'
                    },
                    {
                        title: 'Cursor计费问题',
                        content: '赠送额度消耗异常快\\n计费不透明\\n用户反馈频繁',
                        source: '费用陷阱'
                    },
                    {
                        title: '低价Claude Code服务',
                        content: '市面低价服务可能是伪装\\n实际使用Deepseek等模型\\n效果差异巨大',
                        source: '价格陷阱'
                    },
                    {
                        title: 'Deepseek活跃度',
                        content: '流量和用户活跃度下滑\\n免费优势难以持续\\n用户转向垂直工具',
                        source: '市场变化'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Augment真的比Cursor好用吗？',
                        answer: '多位用户实测反馈：Augment在上下文理解、代码修改精确度、执行透明度方面确实优于近期表现不佳的Cursor。同样提示词下，Augment成功率更高。提供14天免费试用，建议亲自体验',
                        source: '工具选择'
                    },
                    {
                        question: 'Cursor卡在Running terminal command怎么办？',
                        answer: '不要在聊天界面执行命令，尤其是服务类命令。手动复制AI生成的命令，在IDE的终端（Terminal）中直接运行。这是UI交互层的兼容性问题',
                        source: '故障排除'
                    },
                    {
                        question: '如何识别伪装的Claude Code服务？',
                        answer: '低价服务要警惕，可能通过API中转使用Deepseek等模型冒充。可参考claude-code-router项目了解技术原理。选择官方或信誉良好的服务商',
                        source: '防骗指南'
                    },
                    {
                        question: '为什么说用户是AI游牧民族？',
                        answer: '用户对AI工具几乎没有忠诚度，不断迁移追求更好方案。"能用"和"绝对好用"之间存在巨大鸿沟，不信任感累积导致用户流失。垂直专精工具比通用大模型更有黏性',
                        source: '行业思考'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '低价Claude Code服务陷阱',
                        content: '市面上部分低价服务通过API中转，实际使用Deepseek等低成本模型冒充Claude，效果差异巨大。选择服务需谨慎验证',
                        type: 'warning',
                        source: '服务风险'
                    },
                    {
                        title: 'Cursor计费透明度问题',
                        content: '用户反馈Cursor赠送额度消耗异常快，计费不透明。使用前建议详细了解计费规则，避免超支',
                        type: 'warning',
                        source: '费用风险'
                    },
                    {
                        title: 'AI工具依赖风险',
                        content: '用户忠诚度低，工具迁移频繁。过度依赖单一工具可能影响工作效率，建议准备备选方案',
                        type: 'info',
                        source: '依赖风险'
                    }
                ]
            }
        },
        summary: '7月8日社群精华：Augment强势挑战Cursor引发AI编程工具格局重塑，AI游牧民族现象揭示用户忠诚度危机，社区渴望新手成功经验分享',
        highlights: [
            '⚔️ AI编程三国杀',
            '🏃 用户游牧迁移',
            '🌟 Augment崛起',
            '📉 Deepseek下滑'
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
    console.log('✅ 2025-07-08 详细内容已更新');
    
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
parse20250708();