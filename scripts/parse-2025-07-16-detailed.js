const fs = require('fs');
const path = require('path');

function parse20250716() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-16.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-16.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-16 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    // 基础结构，实际内容需要从markdown解析
    const jsonData = {
        date: '2025-07-16',
        dayOfWeek: '周二',
        title: 'AI日报 - 2025-07-16',
        description: '新AI IDE Kiro引爆社区体验毁誉参半，Claude与OpenAI全球服务中断，古法开发vs Vibe Coding模式探讨',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: '新一代AI IDE "Kiro" 引爆社区，用户体验毁誉参半',
                        content: '一款名为 Kiro 的新型AI IDE今日成为群内讨论焦点。其创新的 "Spec -> Design -> Task" 工作流、自动任务拆解、实时代码变更Diff预览以及强大的规则自定义功能，被誉为"结合了VSCode Copilot、Cursor、Claude Code的巨型缝合怪"。然而，由于目前免费，大量用户涌入导致服务器压力巨大，性能问题突出，频繁出现任务中断和响应缓慢。高峰期一个任务可能需要1-2小时；深夜速度则会"飞快"',
                        source: '工具评测'
                    },
                    {
                        title: 'Anthropic（Claude）与OpenAI出现全球性服务中断与性能下降',
                        content: '大量用户反馈无法正常使用Claude及ChatGPT服务。Claude官方服务和通过API（包括AnyRouter等中转）均出现连接问题、响应超时和服务器超负荷提示。同时，ChatGPT也出现大范围"Unusual activity"报错，即便使用高质量住宅IP也无法幸免。之前2分钟的Claude Opus 3任务，今天执行了13分钟。这反映出AI应用层对底层大模型服务的严重依赖性，以及当前算力资源的全球性紧缺',
                        source: '服务状态'
                    },
                    {
                        title: '"古法开发" vs "Vibe Coding"：AI编程模式的务实探讨',
                        content: '群内对纯AI驱动的"Vibe Coding"和传统编程相结合的"古法开发"模式进行了深入讨论。核心观点认为，90%的需求并不需要最顶级的模型，纯AI生成的代码"AI味"很重，调试和修改成本反而更高。有经验的开发者倾向于利用AI进行架构规划和代码生成，再手动进行精细化调整和UI实现。一位开发者表示："可能你调1~2小时的AI生成卡片，我古法开发就1分钟"',
                        source: '开发模式'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Kiro AI IDE',
                        description: '集成多种AI编程工具的新型IDE',
                        usage: '通过spec.md, design.md, task.md三个文件引导，实现从需求到设计的自动化拆解。支持多窗口同时运行，可随时打断和修改工作流',
                        highlight: '工作流革新',
                        isNew: true,
                        source: '新品发布'
                    },
                    {
                        type: 'tool',
                        name: 'IndieKeywords.com',
                        description: '群友开发的关键词搜索量工具',
                        usage: '提供比Semrush更实时的关键词搜索量估算。通过Google Trends API，以已知搜索量的词为基准，通过趋势对比来估算目标关键词的搜索量',
                        highlight: '实时估算',
                        source: '社区项目'
                    },
                    {
                        type: 'tool',
                        name: 'RooCode + Deepseek',
                        description: '架构规划和代码生成组合',
                        usage: '用于架构规划和初始代码生成，之后再手动进行精细化调整，效率超过纯AI编程',
                        highlight: '混合开发',
                        source: '工具组合'
                    },
                    {
                        type: 'tool',
                        name: 'Claude官方状态页',
                        description: '服务状态监控',
                        usage: '访问status.anthropic.com查看Claude服务状态，判断是否为全球性问题',
                        highlight: '状态监控',
                        source: '官方工具'
                    },
                    {
                        type: 'tool',
                        name: 'AnyRouter',
                        description: 'API中转服务',
                        usage: 'Claude API中转服务，但今日也受到全球性服务中断影响',
                        highlight: 'API中转',
                        source: '第三方服务'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Kiro IDE使用体验总结',
                        content: 'Kiro在task.md直接点start task的体验比Cursor好太多。每个步骤修改都能看到diff，给人很大的掌控感。但存在问题：不支持拖拽文档到对话框、选中代码后输入框无法输入中文、aborted错误频发、高峰期极度缓慢',
                        source: '工具评测'
                    },
                    {
                        title: '古法开发效率论',
                        content: '纯vibe coding多数人用还是AI味很严重，需要烧很多token才能得到刚好的效果，花的时间还不如古法开发。可能你调1~2小时的AI生成卡片，我古法开发就1分钟。这是基于个人优势，古法开发的优势不能抛弃',
                        source: '开发经验'
                    },
                    {
                        title: 'AI编程的正确姿势',
                        content: '90%的需求不需要最顶级的模型。建议使用AI进行架构规划和代码生成（如RooCode+Deepseek），再手动进行精细化调整和UI实现，效率远超纯粹依赖AI进行"炼丹"',
                        source: '最佳实践'
                    },
                    {
                        title: '服务中断应对策略',
                        content: '当Claude/ChatGPT出现全球性服务中断时，建议：1.查看官方状态页确认问题；2.准备多个备用工具；3.考虑使用本地模型；4.错峰使用（避开中国白天高峰期）',
                        source: '应急方案'
                    },
                    {
                        title: 'Kiro Agent Steering配置',
                        content: '通过左侧Kiro图标下的Agent Steering可配置项目级规则，如设置回复语言。支持自然语言设置hooks和rules，实现高度自定义',
                        source: '配置技巧'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'AI算力全球性紧缺',
                        content: '全世界都缺Claude的算力。Claude和ChatGPT同时出现服务中断，反映出当前AI算力资源的全球性紧缺，以及AI应用层对底层大模型服务的严重依赖',
                        source: '行业现状'
                    },
                    {
                        title: 'AI IDE市场竞争加剧',
                        content: 'Kiro作为新玩家入场，被称为"VSCode Copilot、Cursor、Claude Code的巨型缝合怪"，显示AI IDE市场竞争愈发激烈，产品功能趋向融合',
                        source: '市场动态'
                    },
                    {
                        title: '免费策略带来的挑战',
                        content: 'Kiro因免费策略吸引大量用户，导致服务器压力巨大，性能问题突出。这反映出AI工具免费策略的两难：既要吸引用户，又要保证服务质量',
                        source: '商业模式'
                    },
                    {
                        title: 'AI编程模式分化',
                        content: '开发者社区出现明显分化：一派追求纯AI驱动的"Vibe Coding"，另一派坚持AI辅助的"古法开发"。这种分化将影响未来AI编程工具的发展方向',
                        source: '技术趋势'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Kiro AI IDE',
                        content: '新一代AI IDE，支持规范化工作流，免费使用但高峰期性能差',
                        source: 'AI工具'
                    },
                    {
                        title: 'IndieKeywords.com',
                        content: '群友开发的关键词搜索量估算工具，比Semrush更实时',
                        source: 'SEO工具'
                    },
                    {
                        title: 'status.anthropic.com',
                        content: 'Claude官方服务状态页，实时查看服务状态',
                        source: '监控页面'
                    },
                    {
                        title: 'status.openai.com',
                        content: 'OpenAI官方服务状态页，查看ChatGPT等服务状态',
                        source: '监控页面'
                    },
                    {
                        title: 'RooCode + Deepseek组合',
                        content: '架构规划和代码生成的高效组合，适合混合开发模式',
                        source: '工具组合'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Kiro AI IDE',
                        content: '目前完全免费\\n导致服务器压力巨大\\n未来可能推出付费版',
                        source: '免费工具'
                    },
                    {
                        title: 'Claude API性能对比',
                        content: '正常情况：2分钟完成Opus 3任务\\n今日高峰：13分钟完成同样任务\\n性能下降6.5倍',
                        source: '性能数据'
                    },
                    {
                        title: '高峰期时间成本',
                        content: '中国白天：Kiro任务需1-2小时\\n深夜时段：速度"飞快"\\n建议错峰使用',
                        source: '时间成本'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Kiro IDE真的好用吗？',
                        answer: 'Kiro的工作流创新很好，spec->design->task的流程清晰，diff预览给人掌控感。但免费导致服务器压力大，高峰期极慢，还有中文输入、文档拖拽等bug。建议深夜使用',
                        source: '工具评价'
                    },
                    {
                        question: '纯AI编程和古法开发哪个更高效？',
                        answer: '90%的需求不需要顶级模型。纯AI生成代码"AI味"重，调试成本高。建议用AI做架构规划和初始代码，再手动调优。有经验开发者古法1分钟完成的，AI可能要调1-2小时',
                        source: '开发模式'
                    },
                    {
                        question: 'Claude和ChatGPT都挂了怎么办？',
                        answer: '这是全球性算力紧缺问题。建议：1.查看官方状态页；2.准备多个备用工具；3.使用本地模型；4.错峰使用避开高峰期',
                        source: '应急方案'
                    },
                    {
                        question: 'IndieKeywords.com是什么？',
                        answer: '群友开发的关键词搜索量估算工具，通过Google Trends API和已知基准词对比，提供比Semrush更实时的搜索量估算',
                        source: '工具介绍'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '免费工具稳定性风险',
                        content: 'Kiro因免费导致大量用户涌入，服务器不堪重负，频繁出现任务中断和响应缓慢。依赖免费工具需要准备备用方案',
                        type: 'warning',
                        source: '服务风险'
                    },
                    {
                        title: 'AI服务全球性中断风险',
                        content: 'Claude和ChatGPT同时出现服务问题，显示AI基础设施脆弱性。建议不要过度依赖单一AI服务',
                        type: 'warning',
                        source: '依赖风险'
                    },
                    {
                        title: 'AI代码质量风险',
                        content: '纯AI生成的代码"AI味"严重，调试和维护成本高。不要盲目追求全AI编程，保持人工把控很重要',
                        type: 'info',
                        source: '代码质量'
                    }
                ]
            }
        },
        summary: '7月16日社群精华：Kiro AI IDE引爆讨论但性能堪忧，Claude/ChatGPT全球服务中断暴露算力危机，古法开发vs AI编程引发效率之争',
        highlights: [
            '🚀 Kiro IDE发布',
            '⚠️ 全球AI服务中断',
            '🤔 古法vs AI编程',
            '💡 混合开发模式'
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
    console.log('✅ 2025-07-16 详细内容已更新');
    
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
parse20250716();