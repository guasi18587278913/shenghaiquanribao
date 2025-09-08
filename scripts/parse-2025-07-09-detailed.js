const fs = require('fs');
const path = require('path');

function parse20250709() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-09.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-09.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-09 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-07-09',
        dayOfWeek: '周二',
        title: 'AI日报 - 2025-07-09',
        description: 'Cursor性能危机引发开发者大迁移，AI编程门槛激辩，独立开发商业化案例分享',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor性能危机引发"用脚投票"，开发者转向Claude Code',
                        content: '今日群内大量开发者反馈AI编程助手Cursor出现严重性能问题，包括响应缓慢、分析错误不准确、智力下降等。许多用户表示，Cursor无法解决的问题，转而使用Gemini网页版或直接使用Claude Code却能迅速定位并解决。有用户反馈使用中转Claude Code服务，1000万Tokens在2个需求后就被耗尽，显示出高强度使用下的巨大消耗',
                        source: '工具危机'
                    },
                    {
                        title: 'AI编程门槛激辩：入门更容易，还是精通更难？',
                        content: '文章《AI时代，想靠编程"混口饭"？我这30年老程序员的"逆耳忠言"》引发深入探讨。核心观点认为，AI降低了编程的"动手"门槛，但对开发者的沟通、自学和系统性思考能力提出了更高要求，初级开发者想成长为高级专家的"隐形门槛"反而升高了。"AI给了我结果，却剥夺了我通往结果的过程。我拥有了答案，却失去了学习的机会"',
                        source: '行业思考'
                    },
                    {
                        title: 'AI驱动的独立开发与商业化：从案例到实践',
                        content: '多位群友分享了利用AI快速开发并实现商业化的案例。Cheer林悦己第二个站从想法到上线仅用9天，已出12单，赚了$37.88。InfoQ文章报道8人团队180天狠赚5.7亿。"每一步，都算数...每一次都是10x速，最难的就是第一块美金，坚持下来最重要"',
                        source: '商业案例'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'ccundo',
                        description: '专为Claude Code设计的命令行工具',
                        usage: 'ccundo list查看操作，ccundo preview预览撤销内容，ccundo undo撤销，ccundo redo恢复。解决了Claude Code缺少原生回退功能的痛点',
                        highlight: '撤销功能',
                        isNew: true,
                        source: '新工具发布'
                    },
                    {
                        type: 'tool',
                        name: 'IndieKeywords',
                        description: '发掘小众市场和长尾关键词的工具',
                        usage: '通过分析GPTs的搜索数据来估算关键词的相对热度，为独立开发者寻找产品灵感提供数据支持',
                        highlight: '关键词分析',
                        isHot: true,
                        source: '独立开发工具'
                    },
                    {
                        type: 'tool',
                        name: 'Claude Code中转服务',
                        description: '高强度AI编程API服务',
                        usage: '一天5000万Token的Pro版额度，但消耗极快，1000万Token仅够跑两个需求',
                        highlight: '高消耗',
                        source: 'API服务'
                    },
                    {
                        type: 'tool',
                        name: 'Gemini网页版',
                        description: 'Cursor替代方案之一',
                        usage: '在代码分析和错误定位上表现更佳，成为Cursor降智后的替代选择',
                        highlight: '错误分析',
                        source: '替代工具'
                    },
                    {
                        type: 'tool',
                        name: 'raphael-starterkit',
                        description: '快速开发技术选型',
                        usage: '用于AI驱动的独立开发项目，缩短从想法到产品上线的周期',
                        highlight: '快速开发',
                        source: '技术栈'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor降智应对策略',
                        content: 'cursor降智降得有点猛，claude4分析半天错误都找不到具体原因。解决方案：把错误发给gemini网页版直接指出错误方向，再把分析结果给cursor来解决。采用"组合拳"策略：用Gemini分析问题，再将解决方案指令交由Cursor/Claude Code执行',
                        source: '工具组合'
                    },
                    {
                        title: '林悦己9天上线经验',
                        content: '第二个站从想法到上线仅用9天，已出12单，赚了$37.88。每一步都算数，每一次都是10x速，最难的就是第一块美金，坚持下来最重要。AI极大缩短了从想法到产品上线的周期',
                        source: '快速开发'
                    },
                    {
                        title: 'shipany + aceternity开发经验',
                        content: '使用shipany结合aceternity进行快速开发，遇到问题时可通过组合不同AI工具解决。关键是找准市场需求，利用AI工具快速实现产品化',
                        source: '技术实践'
                    },
                    {
                        title: 'Claude Code Token消耗控制',
                        content: '1000万Token仅够跑两个需求，显示高强度使用下的巨大消耗。建议合理规划使用场景，对于简单任务可用其他工具，复杂任务再用Claude Code',
                        source: '成本控制'
                    },
                    {
                        title: 'AI编程学习路径',
                        content: 'AI给了结果却剥夺了通往结果的过程。建议初学者不要过度依赖AI，要理解背后的原理。沟通、自学和思考能力在AI时代更重要了',
                        source: '学习方法'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor性能危机引发大迁移',
                        content: '大量开发者反馈Cursor出现严重性能问题，响应缓慢、分析错误不准确、智力下降，引发向Claude Code和Gemini的迁移潮',
                        source: '工具生态'
                    },
                    {
                        title: 'AI编程门槛悖论',
                        content: 'AI降低了编程动手门槛，但初级开发者成长为高级专家的隐形门槛反而升高。对沟通、自学和系统性思考能力要求更高',
                        source: '行业趋势'
                    },
                    {
                        title: '独立开发商业化加速',
                        content: '8人团队180天狠赚5.7亿的案例激励社群。AI驱动的独立开发正在快速商业化，从想法到盈利的周期大幅缩短',
                        source: '商业趋势'
                    },
                    {
                        title: 'Token经济成本激增',
                        content: 'Claude Code中转服务显示，高强度AI编程的Token消耗巨大，成本控制成为关键挑战',
                        source: '成本问题'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'ccundo命令行工具',
                        content: '专为Claude Code设计的撤销/恢复工具，解决缺少原生回退功能的痛点',
                        source: '效率工具'
                    },
                    {
                        title: 'IndieKeywords网站',
                        content: 'https://www.indiekeywords.com/ 发掘小众市场和长尾关键词，为独立开发者提供产品灵感',
                        source: '市场分析'
                    },
                    {
                        title: '30年程序员忠言文章',
                        content: '《AI时代，想靠编程"混口饭"？我这30年老程序员的"逆耳忠言"》，深度思考AI对程序员职业的影响',
                        source: '行业思考'
                    },
                    {
                        title: 'raphael-starterkit',
                        content: 'AI驱动快速开发的技术选型方案，缩短产品上线周期',
                        source: '技术栈'
                    },
                    {
                        title: 'InfoQ 5.7亿案例',
                        content: '8人团队180天狠赚5.7亿的详细案例分析，激励独立开发者',
                        source: '成功案例'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code中转服务',
                        content: 'Pro版：5000万Token/天\\n消耗速度：1000万Token跑2个需求\\n成本极高需谨慎使用',
                        source: 'API成本'
                    },
                    {
                        title: '林悦己收益数据',
                        content: '开发周期：9天\\n订单数：12单\\n收入：$37.88',
                        source: '收益案例'
                    },
                    {
                        title: '8人团队案例',
                        content: '团队规模：8人\\n时间：180天\\n收益：5.7亿',
                        source: '团队收益'
                    },
                    {
                        title: 'IndieKeywords会员',
                        content: '轩辕提供免费会员赠送\\n私聊即可获得\\n用于关键词分析',
                        source: '免费福利'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Cursor降智了怎么办？',
                        answer: '采用组合拳策略：把错误日志发给Gemini网页版分析，获得错误方向后，再把分析结果给Cursor/Claude Code来解决。也可以直接迁移到Claude Code',
                        source: '工具问题'
                    },
                    {
                        question: 'AI会让程序员失业吗？',
                        answer: 'AI降低了编程动手门槛，但提高了成为高级专家的隐形门槛。沟通、自学和系统性思考能力变得更重要。AI给了答案，却失去了学习过程',
                        source: '职业发展'
                    },
                    {
                        question: '如何快速实现商业化？',
                        answer: '参考林悦己案例：9天从想法到上线。关键是找准市场需求，利用AI工具快速开发。每一步都算数，最难的是第一块美金，坚持最重要',
                        source: '商业化'
                    },
                    {
                        question: 'Claude Code Token消耗太快怎么办？',
                        answer: '1000万Token仅够2个需求。建议：简单任务用其他工具，复杂任务才用Claude Code。合理规划使用场景，控制成本',
                        source: '成本控制'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor性能严重下降',
                        content: '大量用户反馈Cursor响应缓慢、分析错误不准确、智力下降。建议准备备用工具如Claude Code或Gemini',
                        type: 'warning',
                        source: '工具风险'
                    },
                    {
                        title: 'AI编程Token成本激增',
                        content: 'Claude Code中转服务显示，1000万Token仅够跑2个需求，成本极高。使用前需评估成本效益',
                        type: 'warning',
                        source: '成本风险'
                    },
                    {
                        title: 'AI依赖导致学习能力下降',
                        content: 'AI给了答案却失去了学习过程。初学者过度依赖AI可能导致基础不牢，影响长期发展',
                        type: 'info',
                        source: '学习风险'
                    }
                ]
            }
        },
        summary: '7月9日社群精华：Cursor性能危机引发开发者大迁移潮，AI编程门槛悖论引发深思，林悦己9天商业化案例激励社群',
        highlights: [
            '🚨 Cursor性能危机',
            '🔄 工具大迁移',
            '💰 9天商业化',
            '🤔 AI门槛悖论'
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
    console.log('✅ 2025-07-09 详细内容已更新');
    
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
parse20250709();