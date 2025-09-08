const fs = require('fs');
const path = require('path');

function parse20250722() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-22.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-22.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-22 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    // 解析后的完整数据
    const jsonData = {
        date: '2025-07-22',
        dayOfWeek: '周一',
        title: 'AI日报 - 2025-07-22',
        description: 'Cursor vs Claude Code开发者大迁移，Claude计费支付难题引热议，腾讯入局AI IDE市场',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'AI编程大辩论：Cursor vs. Claude Code，开发者如何抉择？',
                        content: '社群对两大主流AI编程工具Cursor和Claude Code (CC) 进行了激烈讨论。用户反馈Cursor近期频繁崩溃、断网，尤其在处理大段日志粘贴时性能不佳。相比之下，Claude Code被认为代码能力更强，但存在吞消息、无自定义规则等问题。开发者们正在从Cursor大规模迁移至Claude Code，并探索出了"多终端并行"等原生工作流以最大化效率。有用户一天内用CC消耗超过$3000刀的token',
                        source: '社区讨论'
                    },
                    {
                        title: 'Claude Code 计费与支付迷局：官方订阅 VS 第三方渠道',
                        content: '如何为Claude Code付费成为焦点。官方渠道为每月20美元，但需要海外信用卡。许多用户通过淘宝等第三方渠道按量付费，但价格昂贵（一晚消耗50元人民币），且模型能力可能受限。社群内部分享了虚拟信用卡（如Bebingo）和API中转站作为替代支付方案，但均伴随封号和稳定性风险。淘宝渠道Opus模型补全价格高达$75.00/1M tokens',
                        source: '支付问题'
                    },
                    {
                        title: 'AI原生开发工具井喷：新IDE与辅助工具引发关注',
                        content: '除了Cursor和CC，多款新兴AI开发辅助工具进入大众视野。腾讯发布了其首款全栈AI IDE（copilot.tencent.com），直接对标Cursor。此外，zread.ai（快速学习开源项目）、claudecodeui.siteboon.ai（Claude Code图形化管理界面）和Kiro（另一款AI IDE）等工具被频繁提及和试用。市场正在从单一工具依赖转向更细分、更多元的AI原生开发工具生态',
                        source: '工具生态'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'zread.ai',
                        description: '快速学习和解析开源代码库的AI工具',
                        usage: '输入GitHub仓库地址即可开始分析。能帮助开发者迅速理解项目结构、关键逻辑，甚至"团队八卦"和技术趋势，为AI编程提供高质量的上下文',
                        highlight: '开源学习',
                        isNew: true,
                        source: '新工具发布'
                    },
                    {
                        type: 'tool',
                        name: 'Claude Code UI',
                        description: 'Claude Code的图形化界面',
                        usage: '访问claudecodeui.siteboon.ai，为命令行工具Claude Code提供了图形化界面。能将CC的记录显示在聊天会话中，方便管理和追溯对话历史',
                        highlight: '可视化管理',
                        isNew: true,
                        source: '工具增强'
                    },
                    {
                        type: 'tool',
                        name: '腾讯Copilot IDE',
                        description: '腾讯首个全栈AI IDE',
                        usage: '访问copilot.tencent.com，标志着国内大厂正式入局AI原生编程工具市场，将与Cursor等产品展开直接竞争',
                        highlight: '国产AI IDE',
                        isNew: true,
                        source: '大厂发布'
                    },
                    {
                        type: 'tool',
                        name: 'Kiro',
                        description: '另一款AI IDE工具',
                        usage: '新兴的AI编程IDE，被作为Cursor的替代品频繁提及',
                        highlight: 'IDE选择',
                        source: '工具推荐'
                    },
                    {
                        type: 'tool',
                        name: '多终端并行工作流',
                        description: 'Claude Code原生使用技巧',
                        usage: '开十几个终端打开claude code，相当于安排十几个实习生去检测本地这个项目，从各个角度反复论证相互分析各看各的问题',
                        highlight: '效率提升',
                        isHot: true,
                        source: '使用技巧'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor vs Claude Code使用体验对比',
                        content: 'claude code会吞消息，但是代码能力最强；cursor适合新手，可以切换模型，可以看项目文件，但是老断网。建议直接在VSCode或iTerm2等多终端中使用Claude Code，避免通过Cursor的终端',
                        source: '工具对比'
                    },
                    {
                        title: '高效的多终端并行工作法',
                        content: '开十几个终端打开claude code，相当于安排十几个实习生去检测本地这个项目，从各个角度反复论证相互分析各看各的问题。这种方法能最大化利用Claude Code的能力',
                        source: '工作流优化'
                    },
                    {
                        title: '成本控制策略',
                        content: '不建议一开始就大搞特搞，把成本拉高。低成本试错，上规模了才考虑用高成本。有用户一天内用CC消耗超过$3000刀的token，需要谨慎控制使用强度',
                        source: '成本管理'
                    },
                    {
                        title: '终端操作快捷键技巧',
                        content: 'Mac/Linux终端中：Ctrl+A 移到行首，Ctrl+E 移到行尾，Ctrl+K 删除光标后内容，Ctrl+U 删除光标前内容，Option+左右箭头 按单词移动',
                        source: '效率技巧'
                    },
                    {
                        title: '第三方支付渠道风险',
                        content: '淘宝等第三方渠道虽然方便但价格昂贵（一晚50元），且模型能力可能受限。虚拟信用卡和API中转站都伴随封号风险',
                        source: '支付经验'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: '腾讯正式入局AI IDE市场',
                        content: '腾讯发布首个全栈AI IDE（copilot.tencent.com），标志着国内大厂正式进军AI编程工具领域，与Cursor、Claude Code等形成竞争',
                        source: '市场动态'
                    },
                    {
                        title: 'Cursor性能问题引发用户流失',
                        content: 'Cursor近期频繁崩溃、断网，处理大段日志时性能不佳，导致大量用户迁移至Claude Code等替代工具',
                        source: '产品动态'
                    },
                    {
                        title: 'Claude Code成本问题凸显',
                        content: '官方订阅$20/月但只支持Sonnet模型，Opus模型通过API使用价格高达$75.00/1M tokens，高强度使用一天可能消耗数千美元',
                        source: '定价策略'
                    },
                    {
                        title: 'AI编程工具生态多元化',
                        content: '从单一工具依赖转向更细分、更多元的AI原生开发工具生态。zread.ai、claudecodeui、Kiro等新工具涌现',
                        source: '生态发展'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'zread.ai',
                        content: '快速学习开源项目的AI工具，输入GitHub仓库地址即可分析项目结构和关键逻辑',
                        source: '学习工具'
                    },
                    {
                        title: 'claudecodeui.siteboon.ai',
                        content: 'Claude Code的Web图形化界面，2025年7月上线，解决纯终端操作不便的问题',
                        source: '辅助工具'
                    },
                    {
                        title: '腾讯Copilot IDE',
                        content: 'copilot.tencent.com，腾讯首个全栈AI IDE，直接对标Cursor',
                        source: '开发工具'
                    },
                    {
                        title: 'Bebingo虚拟信用卡',
                        content: '用于支付海外服务的虚拟信用卡，但存在封号风险',
                        source: '支付工具'
                    },
                    {
                        title: '终端快捷键大全',
                        content: 'Ctrl+A/E（行首/尾）、Ctrl+K/U（删除）、Option+箭头（单词移动）等Mac/Linux终端操作技巧',
                        source: '效率技巧'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code官方订阅',
                        content: '$20/月\\n只支持Sonnet模型\\n需要海外信用卡',
                        source: '官方定价'
                    },
                    {
                        title: '淘宝第三方API',
                        content: 'Opus模型：$75.00/1M tokens\\n一晚消耗约50元人民币\\n价格昂贵但无需海外支付',
                        source: '第三方渠道'
                    },
                    {
                        title: 'Cursor Pro',
                        content: '$20/月\\n支持多模型切换\\n可查看项目文件',
                        source: '竞品价格'
                    },
                    {
                        title: '高强度使用成本警示',
                        content: '有用户一天消耗超过$3000\\n需要严格控制使用强度\\n建议低成本试错',
                        source: '成本案例'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '同学你们的Claude code怎么付费的？',
                        answer: '官方订阅$20/月需要海外信用卡。淘宝按流量付费但很贵，一晚上50元就没了。可以考虑虚拟信用卡如Bebingo，或使用API中转站，但都有风险',
                        source: '支付问题'
                    },
                    {
                        question: 'Cursor和Claude Code哪个更好？',
                        answer: 'Claude Code代码能力最强但会吞消息；Cursor适合新手，可切换模型看项目文件，但频繁断网。建议根据需求选择，高手用CC，新手用Cursor',
                        source: '工具选择'
                    },
                    {
                        question: '如何提高Claude Code使用效率？',
                        answer: '开十几个终端并行使用，像管理十几个实习生一样从各个角度分析项目。直接在VSCode或iTerm2中使用，避免通过Cursor终端',
                        source: '效率提升'
                    },
                    {
                        question: '命令行中如何高效操作？',
                        answer: 'Mac/Linux: Ctrl+A到行首，Ctrl+E到行尾，Ctrl+K删除光标后内容，Ctrl+U删除光标前内容，Option+箭头按单词移动',
                        source: '操作技巧'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '第三方支付渠道封号风险',
                        content: '使用虚拟信用卡、API中转站等第三方支付渠道存在账号被封风险。建议优先使用官方渠道，谨慎选择第三方服务',
                        type: 'warning',
                        source: '支付风险'
                    },
                    {
                        title: 'Token消耗成本失控风险',
                        content: '高强度使用Claude Code可能导致巨额费用，有用户一天消耗超过$3000。建议设置使用限额，低成本试错',
                        type: 'warning',
                        source: '成本风险'
                    },
                    {
                        title: 'Cursor稳定性问题',
                        content: 'Cursor频繁崩溃、断网，处理大段文本时容易卡死。建议准备备用方案，重要项目考虑迁移',
                        type: 'info',
                        source: '工具稳定性'
                    }
                ]
            }
        },
        summary: '7月22日社群精华：Cursor性能问题引发向Claude Code大迁移，支付难题成焦点，腾讯等新玩家入局AI IDE市场加速竞争',
        highlights: [
            '🔄 Cursor大迁移',
            '💰 CC支付难题',
            '🚀 腾讯AI IDE',
            '💡 多终端并行'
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
    console.log('✅ 2025-07-22 详细内容已更新');
    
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
parse20250722();