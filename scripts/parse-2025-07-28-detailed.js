const fs = require('fs');
const path = require('path');

function parse20250728() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-28.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-28.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-28 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    // 解析后的完整数据
    const jsonData = {
        date: '2025-07-28',
        dayOfWeek: '周日',
        title: 'AI日报 - 2025-07-28',
        description: '智谱发布开源旗舰模型GLM-4.5性能直逼Claude-4，Claude Code实用性深入探讨，AI产品出海公司注册指南',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: '智谱发布开源旗舰模型 GLM-4.5，性能直逼 Claude-4',
                        content: '智谱深夜突发新一代旗舰模型GLM-4.5，并全面开源（MIT协议）。该模型在参数效率、性能和定价上均展现出强大竞争力。GLM-4.5以355B总参数（32B激活）在综合评测中登顶开源模型SOTA，并号称在部分场景中可平替Claude-4-Sonnet。为保证透明度，官方甚至公开了所有评测的题目和Agent轨迹，此举在行业内极为罕见。模型：GLM-4.5 (355B参数) 和 GLM-4.5-Air (106B参数)。训练数据：15万亿token通用数据 + 8万亿token领域数据。定价：API调用价格低至输入0.8元/百万tokens，输出2元/百万tokens',
                        source: '官方发布'
                    },
                    {
                        title: 'Claude Code 实用性深入探讨：从API对接到Sub-agent构建',
                        content: '社区围绕Claude Code的实际应用展开了热烈讨论。核心议题包括如何将其接入第三方服务（如Supabase、智谱API）以及如何通过构建Sub-agent提升开发效率。成员分享了从踩坑到解决问题的全过程，强调了阅读官方文档的重要性，并贡献了高质量的Code Review Agent提示词。一条export命令解决了困扰一天的API对接问题',
                        source: '社区讨论'
                    },
                    {
                        title: 'AI产品出海第一步：美/英公司注册与支付渠道选择',
                        content: '针对AI产品出海，群内讨论了注册美国公司与英国公司的利弊。结论是，面向全球化、追求快速接入主流支付渠道（Stripe, Mercury）的SaaS或数字产品，首选美国LLC。若重点服务英欧客户或寻求更低成本，可选择英国公司。英国公司注册成本约1300元，显著低于美国。大部分线上SaaS/课程/数字产品，开美国LLC，Stripe、Mercury秒接，出海收美元最快',
                        source: '经验分享'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: '智谱 GLM-4.5',
                        description: '国产开源新标杆，性能强劲，价格极具竞争力',
                        usage: '官方宣称在编程、推理和Agent能力上表现卓越，可作为Claude Code的高性价比替代方案。免费体验：访问 z.ai。API调用：注册 BigModel.cn 获取API Key。兼容Claude Code：通过设置环境变量实现',
                        highlight: '开源SOTA',
                        isNew: true,
                        source: '产品发布'
                    },
                    {
                        type: 'tool',
                        name: 'Clash Meta',
                        description: '代理工具，解决Cursor中Claude Code API连接问题',
                        usage: '替代Clash Verge，解决在Cursor中使用Claude Code时的API错误问题',
                        highlight: '连接稳定',
                        source: '工具推荐'
                    },
                    {
                        type: 'tool',
                        name: 'Claude Code Sub-agent',
                        description: '代码检视专用Agent',
                        usage: '创建专用Sub-agent进行代码检视，自动分析git修改，排序commit风险，提供测试建议',
                        highlight: '效率提升',
                        isHot: true,
                        source: '最佳实践'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: '构建Code Review Sub-agent',
                        content: '创建专用的代码检视Sub-agent，使用高质量Prompt：你是代码检视专家，当前git修改了很多文件，由于是AI生成的，因此需要详细的测试和代码检视之后才能commit。需要首先看所有git修改，从大体上告诉我每个文件修改的主要目的。然后排序哪些可以直接commit，哪些风险较大需要详细检视。代码format、typo、修复warning可以直接commit，UI修改需要测试不同屏幕适配，代码逻辑修改需要详尽的DT测试',
                        source: '技术实践'
                    },
                    {
                        title: 'Cursor中Claude Code API错误解决',
                        content: '在Cursor中使用Claude Code，通过Clash Verge全局代理出现API错误。解决方案：更换为Clash Meta客户端解决了连接问题',
                        source: '问题解决'
                    },
                    {
                        title: 'Kiro IDE终端花屏乱码修复',
                        content: 'Kiro IDE（或类似终端工具）出现花屏、乱码。排除了显卡、驱动和系统问题，确定是IDE内部渲染bug。最终方案：拖动一下终端窗口的大小，即可恢复正常显示',
                        source: '技巧分享'
                    },
                    {
                        title: 'Claude Code调用Supabase MCP配置',
                        content: 'Claude Code无法调用Supabase MCP修改数据库，反复提示重启。解决方案：严格遵循官方文档进行配置。若使用智谱GLM作为Claude Code后端，需设置环境变量：export ANTHROPIC_BASE_URL=https://open.bigmodel.cn/api/anthropic 和 export ANTHROPIC_AUTH_TOKEN={YOUR_API_KEY}',
                        source: 'API配置'
                    },
                    {
                        title: '取件码App成功案例',
                        content: '解决了取快递时信息繁杂、手动输入不便的高频刚需问题。上线首月收入超1000美元，70天通过小红书0成本获客1万+。成功要素：切入痛点、体验优化、精准获客。利用小红书平台进行0成本内容营销，高效触达目标用户',
                        source: '商业案例'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: '智谱GLM-4.5全面开源',
                        content: '智谱发布GLM-4.5系列模型，全面开源（MIT协议），高性能，低成本，高透明度（公开评测轨迹）。在代码、推理、Agent能力上进行了重点优化，支持一键兼容Claude Code框架。国内价格极具颠覆性，输入0.8元/百万tokens，输出2元/百万tokens',
                        source: '新品发布'
                    },
                    {
                        title: '国内外AI生态对比',
                        content: '海外疯狂涨价、国内疯狂开源。这个生态差异反映了不同市场的竞争策略。国内通过开源和低价策略快速占领市场，海外则通过高定价维持利润率',
                        source: '行业观察'
                    },
                    {
                        title: 'AI产品出海公司选择',
                        content: '美国LLC适合全球化SaaS产品，可快速接入Stripe和Mercury。英国公司适合欧洲市场，注册成本更低（约1300元）。有条件建议都开',
                        source: '出海策略'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'GLM-4.5开源仓库',
                        content: 'GitHub: https://github.com/zai-org/GLM-4.5, HuggingFace: https://huggingface.co/collections/zai-org/glm-45-687c621d34bda8c9e4bf503b, 评测轨迹数据集: https://huggingface.co/datasets/zai-org/CC-Bench-trajectories',
                        source: '官方资源'
                    },
                    {
                        title: 'Clash Meta for Mac',
                        content: '解决Cursor中Claude Code API连接问题的代理工具，群内分享了Mac版ClashX.Meta.zip',
                        source: '工具下载'
                    },
                    {
                        title: '三天搞定美国公司注册教程',
                        content: '详细介绍如何注册美国LLC公司，包括流程、费用、注意事项等，适合计划出海的独立开发者和创业者',
                        source: '教程分享'
                    },
                    {
                        title: 'Code Review Agent Prompt',
                        content: '高质量的代码检视Agent提示词模板，可直接复制使用，提升代码审查效率',
                        source: 'Prompt模板'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'GLM-4.5定价',
                        content: '官方价格：输入0.8元/百万tokens，输出2元/百万tokens\nOpenRouter价格：输入$0.6/M，输出$2.2/M\n官方人民币价格比第三方美元价格更具优势',
                        source: '价格对比'
                    },
                    {
                        title: 'GLM-4.5-Air定价',
                        content: 'OpenRouter价格：输入$0.2/M，输出$1.1/M\n官方暂未公布独立Air版人民币价格',
                        source: '价格信息'
                    },
                    {
                        title: '英美公司注册成本',
                        content: '英国公司注册：约1300元\n美国LLC注册：费用更高但可快速接入Stripe和Mercury\n建议根据目标市场选择',
                        source: '成本分析'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '准备出海做SaaS，应该注册美国公司还是英国公司？',
                        answer: '首选美国LLC：如果你的产品是线上SaaS、课程或数字产品，目标是全球用户，特别是需要快速收款美元。美国LLC可以方便地接入Stripe和Mercury等主流金融服务。考虑英国公司：如果你的主要客户在英国或欧盟，或者你对初始成本非常敏感，英国公司是更便宜的选择（注册费约1300元）。终极建议：有条件就都开。税务方面，美国有免税州政策，但具体到公司业务免税需要详细咨询专业人士',
                        source: '出海指南'
                    },
                    {
                        question: '如何购买用于App测试的美区Google Play账号？',
                        answer: '直接购买成品美区账号很困难，因为涉及支付信息绑定。推荐自行注册谷歌账号，然后通过绑定有效的美国支付方式（如美区信用卡）并将地址信息更改为美国，从而将账号转为美区。可以使用虚拟信用卡（如4242开头的测试卡）进行尝试，但这不一定能成功完成真实支付',
                        source: '账号获取'
                    },
                    {
                        question: 'Claude Code如何接入智谱GLM-4.5？',
                        answer: '通过设置环境变量实现兼容：export ANTHROPIC_BASE_URL=https://open.bigmodel.cn/api/anthropic 和 export ANTHROPIC_AUTH_TOKEN={YOUR_API_KEY}。这样就可以在Claude Code中使用GLM-4.5模型',
                        source: '技术配置'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '第三方/学生账号封禁风险',
                        content: '通过闲鱼等非官方渠道购买Cursor等工具学生会员的用户面临风险。有用户反馈，有效期内的学生会员账号突然无法使用，提示地区限制。这表明官方正在加强对非合规账号的清理。建议尽量使用官方渠道订阅服务，避免因账号问题影响开发工作',
                        type: 'warning',
                        source: '安全警示'
                    },
                    {
                        title: '支付/收款渠道KYC审核失败',
                        content: '使用Creem等新兴支付渠道的开发者需注意。有圈友反馈，Stripe审核通过后，在申请Creem时，即使是无风险的AI问答游戏应用，也遭遇了KYC自动验证失败且人工审核无下文的情况。官方回复模糊，等于申请失败。建议准备多个备选收款方案，不要把所有希望寄托在单一渠道上',
                        type: 'warning',
                        source: '支付风险'
                    }
                ]
            }
        },
        summary: '7月28日社群精华：智谱GLM-4.5开源发布震撼业界，Claude Code实用技巧深度分享，AI产品出海公司注册指南',
        highlights: [
            '🚀 GLM-4.5开源',
            '💡 Claude Code技巧',
            '🌍 出海指南',
            '💰 超低定价'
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
    console.log('✅ 2025-07-28 详细内容已更新');
    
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
parse20250728();