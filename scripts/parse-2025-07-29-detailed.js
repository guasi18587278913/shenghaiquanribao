const fs = require('fs');
const path = require('path');

function parse20250729() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-29.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-29.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-29 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    // 解析后的完整数据
    const jsonData = {
        date: '2025-07-29',
        dayOfWeek: '周一',
        title: 'AI日报 - 2025-07-29',
        description: 'Anthropic突发新规限制Claude Max会员用量，编码工具链组合拳成为新范式，Hugging Face域名被用于SEO引流',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Anthropic 突发新规，限制Claude Max会员用量',
                        content: 'Anthropic 宣布将从8月28日起，为其每月$100和$200的Max套餐增加每周使用上限，以应对部分用户极高的模型消耗。此举打破了此前用户对"无限额度"的预期，引发社区激烈讨论。Max 5x ($100/月)：每周约 15-35小时 Opus 4 + 140-280小时 Sonnet 4；Max 20x ($200/月)：每周约 24-40小时 Opus 4 + 240-480小时 Sonnet 4。影响范围：官方称影响不到5%的订阅者',
                        source: '官方公告'
                    },
                    {
                        title: '编码工具链"组合拳"成为新范式，国产模型定位辅助角色',
                        content: '开发者社群普遍采用"多工具组合"的策略来应对复杂的开发需求。大家倾向于使用Claude Code或GPT-O3作为核心生产力工具，处理复杂的逻辑和代码生成；同时，将国产模型（如GLM-4.5, Kimi K2）或本地化IDE（如CodeBuddy）作为辅助，用于处理中文需求、搭建项目框架或执行简单任务。Cursor的地位被多种工具组合所挑战',
                        source: '社区讨论'
                    },
                    {
                        title: 'Hugging Face域名被用于SEO引流，引发权重传递讨论',
                        content: '群内分享了一个利用Hugging Face高权重域名进行SEO引流的"骚操作"：在Hugging Face Space上创建一个简单页面，该页面在几秒后自动跳转至运营者自己的网站，从而借助 huggingface.co 域名获取初始排名和流量。案例URL: https://huggingface.co/spaces/wavespeed/wan2.2。在Google看来，外链能否提升排名，取决于索引得到+语境相关+链接属性正确',
                        source: '技术分享'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'CodeBuddy IDE',
                        description: '被评价为Cursor的"山寨版"或"本地化版"',
                        usage: '集成了Claude Code和GLM等模型，针对国内用户做了大量优化，如中文环境设置、一键部署Claude Code、集成Supabase和腾讯云等，对新手极其友好。可用于快速搭建项目框架（搭架子），之后再用Cursor或Claude Code进行精细化开发（雕花）',
                        highlight: '本地化优化',
                        isNew: true,
                        source: '用户反馈'
                    },
                    {
                        type: 'tool',
                        name: 'Microsoft Edge AI 浏览器',
                        description: '集成AI功能的Edge浏览器新版本',
                        usage: '微软发布了集成AI功能的Edge浏览器新版本，试图通过AI优化标签页管理和浏览体验',
                        highlight: 'AI集成',
                        isNew: true,
                        source: '产品发布'
                    },
                    {
                        type: 'tool',
                        name: '组合拳工作流',
                        description: '多工具灵活组合成为主流',
                        usage: 'GLM-4.5 (构思) + Claude Code (编码)：利用GLM进行需求分析和设计，然后交由Claude Code完成高质量代码实现。GPT-O3 (分析) + Claude Code (执行)：当代码复杂度上升时，利用GPT-O3强大的问题分析和解决能力，指挥Claude Code进行具体编码。CodeBuddy (框架) + Cursor (精调)：使用CodeBuddy快速搭建本地化项目基础，再用Cursor进行深度开发',
                        highlight: '工具组合',
                        isHot: true,
                        source: '最佳实践'
                    },
                    {
                        type: 'tool',
                        name: 'GLM-4.5',
                        description: '智谱AI发布的最新模型',
                        usage: '在编程和Agent能力上刷新开源模型SOTA，进一步加剧国产大模型内卷。适合用于需求分析和设计阶段',
                        highlight: '国产突破',
                        isNew: true,
                        source: '产品发布'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'AI代码逻辑不一致问题解决方案',
                        content: 'AI写的代码逻辑与它自己的描述不符（AI幻觉导致代码存在多套逻辑）。解决方案：1.人工检查：审查积分相关的代码，重点关注if判断和注释，寻找是否存在两套实现。2.AI辅助检查：让AI（推荐使用上下文能力强的Gemini）阅读全部代码，生成服务架构图。然后针对架构图的特定环节提问，要求AI解释该环节的代码实现，并明确指出是否存在多套方案或降级逻辑',
                        source: '调试技巧'
                    },
                    {
                        title: '无硬编码的多语言网站开发',
                        content: '在给AI提需求时，明确加入规则："不要将文字硬编码，而是根据网站的语言设置，将相应内容动态存储到对应的JSON文件中。"通过在Prompt中设定架构性规则，可以有效避免AI在开发过程中走捷径（如硬编码），从而生成更健壮、可维护的代码',
                        source: '架构设计'
                    },
                    {
                        title: '利用Discord为海外业务引流和私域运营',
                        content: 'Discord月活达2.2亿，聚集大量游戏、二次元、AI兴趣人群。将其作为独立站的流量来源和私域运营工具，精准触达目标用户。对于目标用户与Discord用户画像重合的业务，可尝试建立社区，结合业务实现变现',
                        source: '运营策略'
                    },
                    {
                        title: '初学者网站外链建设',
                        content: '使用1000userguide.com资源，将自己的网站提交到该目录站及其中收录的其他目录站，可以快速获得一批基础外链。这是新网站冷启动，获取初步搜索引擎发现和基础权重的有效方法',
                        source: 'SEO优化'
                    },
                    {
                        title: 'CodeBuddy使用经验',
                        content: 'code buddy只建议做中文，根本不听你的上下文，硬生生多次把英文网站强改中文。适合快速搭建项目框架，但精细化开发还是需要Cursor或Claude Code',
                        source: '工具评测'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'Anthropic商业化策略转向',
                        content: '发布Claude Max会员使用限制新政，商业化策略从追求用户增长转向关注成本控制与可持续性。这反映了AI公司在快速扩张后开始面临成本压力',
                        source: '行业动态'
                    },
                    {
                        title: '智谱AI发布GLM-4.5',
                        content: '在编程和Agent能力上刷新开源模型SOTA，进一步加剧国产大模型内卷。国产模型在特定领域已经接近或达到国际先进水平',
                        source: '技术突破'
                    },
                    {
                        title: '微软推出AI集成Edge浏览器',
                        content: '推出集成AI Copilot的Edge浏览器新版本，标志着AI深入操作系统和原生应用的趋势在加速。但社区初步反馈较为负面，认为体验不如Arc或国内的豆包浏览器插件',
                        source: '产品动态'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'CodeBuddyIDE',
                        content: '适合新手的本地化AI编程IDE，免费（内测）。通过官方渠道抽奖获取邀请码，通过群友分享的"腾讯云福利站"小程序链接参与抽奖，中奖率极高，几乎人人可得',
                        source: '工具推荐'
                    },
                    {
                        title: '1000userguide.com',
                        content: '新网站/产品目录提交，获取基础外链，免费。直接访问网站即可使用',
                        source: 'SEO资源'
                    },
                    {
                        title: 'Hugging Face Spaces',
                        content: '快速部署AI应用Demo，可用于SEO引流。免费/付费版本，访问huggingface.co/spaces',
                        source: '开发平台'
                    },
                    {
                        title: 'Claude Code + GLM-4.5组合教程',
                        content: '最强性价比编程组合教程，适合AI应用开发者。可通过微信公众号文章获取',
                        source: '教程资源'
                    },
                    {
                        title: 'GPT落地页设计专家Prompt',
                        content: '适合产品经理、独立开发者使用的Prompt模板，可在即刻帖子中获取',
                        source: 'Prompt分享'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Max新价格体系',
                        content: 'Max 5x：$100/月，每周约15-35小时Opus 4 + 140-280小时Sonnet 4\nMax 20x：$200/月，每周约24-40小时Opus 4 + 240-480小时Sonnet 4\n影响范围：不到5%的订阅者\n生效时间：2025年8月28日',
                        source: '官方定价'
                    },
                    {
                        title: 'CodeBuddyIDE',
                        content: '内测期免费\n通过腾讯云福利站抽奖获取邀请码\n中奖率极高，几乎人人可得',
                        source: '限时优惠'
                    },
                    {
                        title: '工具组合成本分析',
                        content: 'Claude Code Pro：$20/月\nGLM-4.5：免费开源\nCodeBuddy：内测免费\nCursor：$20/月\n组合使用可根据需求灵活配置',
                        source: '成本对比'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '使用Claude Code终端时，提示"多账号登录"或无法访问，但网页版正常，怎么办？',
                        answer: '这通常是终端没有走代理通道导致的。即使开了全局代理，很多终端的流量默认也不会通过代理。最简单的解决方案是在代理客户端（如Clash Verge）中开启TUN模式。TUN模式会创建一个虚拟网卡，接管系统所有流量，从而确保终端命令也走代理。在此之前，请确保你的代理节点是"干净"的，即IP地址没有被多人滥用或被服务商标记为高风险',
                        source: '技术支持'
                    },
                    {
                        question: 'AI生成的代码逻辑与描述不符怎么办？',
                        answer: '当AI代码行为与描述不一致时，可以利用AI自身的可视化和代码分析能力来"反向调试"其生成的代码。具体方法：1.人工检查关键逻辑；2.让AI生成架构图；3.针对特定环节要求AI解释实现',
                        source: '调试技巧'
                    },
                    {
                        question: 'CodeBuddy适合什么场景使用？',
                        answer: 'CodeBuddy适合快速搭建项目框架，特别是中文项目。但注意它不太听上下文，会强制改英文为中文。建议用它搭架子，然后用Cursor或Claude Code做精细化开发',
                        source: '工具选择'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '账号封禁风险',
                        content: '使用中转API、共享账号、不干净网络节点的用户面临封号风险。谨慎使用第三方中转服务，其背后可能是利用了会员套餐的漏洞，容易被官方封堵（如本次Claude新政）。使用官方订阅时，务必保证网络环境纯净，避免因IP问题导致账号被暂停或封禁',
                        type: 'warning',
                        source: '安全警示'
                    },
                    {
                        title: 'Claude Max限额新政影响',
                        content: '从8月28日起，Max套餐将有使用时长限制，不再是"无限额度"。重度用户需要重新评估性价比，考虑是否需要调整使用策略或寻找替代方案',
                        type: 'info',
                        source: '政策变化'
                    },
                    {
                        title: '云服务器稳定性风险',
                        content: 'vultr等云服务器也有可能无预警暂停服务，需注意备份重要数据和代码',
                        type: 'warning',
                        source: '基础设施'
                    }
                ]
            }
        },
        summary: '7月29日社群精华：Anthropic突发限制Claude Max用量新规引发热议，编码工具链组合拳成为开发新范式，Hugging Face域名SEO引流技巧分享',
        highlights: [
            '⚠️ Claude Max限额',
            '🔧 工具组合拳',
            '📈 SEO引流技巧', 
            '💻 CodeBuddy发布'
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
    console.log('✅ 2025-07-29 详细内容已更新');
    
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
parse20250729();