const fs = require('fs');
const path = require('path');

function parse20250602() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-06-02.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-06-02.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-06-02',
        dayOfWeek: '周日',
        title: 'AI日报 - 2025-06-02',
        description: '今日Cursor连接问题获解决方案（禁用HTTP/2），ClickVibe插件v0.2.5更新助力网页复刻，MCP配置指南发布，TTS API对比深入。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor连接问题解决',
                        content: '贺铭扬通过禁用HTTP/2成功解决Connection Failed错误，获多人验证有效，Moore助教建议先关闭梯子',
                        source: '贺铭扬'
                    },
                    {
                        title: 'ClickVibe插件v0.2.5发布',
                        content: '大铭🌱更新插件，新增拖拽和UI优化，主要用于拾取网页元素生成Cursor Prompt辅助UI复刻',
                        source: '大铭🌱'
                    },
                    {
                        title: 'MCP配置完整指南',
                        content: '前行分享PDF版配置指南，助力Cursor扩展使用，可扩展单次请求为3-5轮对话',
                        source: '前行'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Cursor连接修复方案',
                        description: '禁用HTTP/2解决Connection Failed错误',
                        usage: '在Cursor设置中关闭HTTP/2选项，Moore助教建议先关掉梯子',
                        highlight: '官方论坛已有讨论帖，多人验证有效',
                        isUpdate: true,
                        source: '贺铭扬、Chipen Yip'
                    },
                    {
                        type: 'tool',
                        name: 'ClickVibe v0.2.5',
                        description: '网页元素抓取Chrome插件更新',
                        usage: '新增拖拽功能和UI优化，用于生成Cursor Prompt，可替代Stagewise插件',
                        highlight: '连续更新三版，支持复刻raphael.app等网页',
                        isUpdate: true,
                        source: '大铭🌱'
                    },
                    {
                        type: 'tool',
                        name: 'GitHub Desktop汉化版',
                        description: '中文版资源分享',
                        usage: '解决Cursor内置Git功能不顺畅的问题，作为备选方案',
                        highlight: '完整汉化包已发布',
                        source: '新一'
                    },
                    {
                        type: 'tool',
                        name: 'MCP插件配置',
                        description: 'interactive-feedback-mcp和mcp-feedback-enhanced',
                        usage: '扩展Cursor对话能力，单次请求扩展为3-5轮，提高效率',
                        highlight: 'PDF完整配置指南已分享',
                        isNew: true,
                        source: '前行、Chipen Yip'
                    },
                    {
                        type: 'tool',
                        name: 'Chatterbox-TTS',
                        description: 'GitHub TTS项目，支持长文本',
                        usage: '支持多种格式、本地运行，免费开源方案',
                        highlight: 'Extended版本功能更强',
                        source: 'Evan'
                    },
                    {
                        type: 'tool',
                        name: 'Assembly AI',
                        description: 'YouTube视频转录工具',
                        usage: '先提取音频再STT，有$50免费活动额度',
                        highlight: '效果稳定，适合视频内容分析',
                        source: '进击的竹子'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Vercel中文字体乱码解决',
                        content: '轩辕遇到Node.js Canvas库问题，需要特殊处理中文字体配置',
                        source: '轩辕'
                    },
                    {
                        title: 'API请求10秒超时解决',
                        content: 'Moore建议使用异步处理、Edge Runtime或升级Vercel套餐（Pro版60秒超时）',
                        source: 'Moore助教'
                    },
                    {
                        title: 'PUA AI技巧',
                        content: '夕远分享通过特定提问方式让AI更深入思考并解决问题，直接询问"你卡住了吗"处理幻觉',
                        source: '夕远'
                    },
                    {
                        title: '国内访问Vercel优化',
                        content: '绑定自定义域名并使用Cloudflare CDN改善访问速度，Moore分享了配置指南',
                        source: 'Moore助教、良辰美'
                    },
                    {
                        title: 'Cursor免费模型使用',
                        content: '优先使用ask模式配合免费模型（如gemini-flash-2.5）分析问题，复杂问题再启用Claude 4',
                        source: 'Moore助教'
                    },
                    {
                        title: 'API Key安全管理',
                        content: '继续强调.env.local配置，防止密钥泄露到GitHub，确保加入.gitignore',
                        source: '小明助教'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'TTS API对比分析',
                        content: '银河星游对比阿里云（便宜）、抖音Seed（效果好）、Minimax及ElevenLabs（质量高但贵），Seed和ElevenLabs获推荐',
                        source: '银河星游、小排老师、星吟'
                    },
                    {
                        title: 'Namecheap账户风控',
                        content: 'Shine分享野卡付款后账户可能被冻结经验，需邮件申诉并提供付款证明',
                        source: 'Shine'
                    },
                    {
                        title: 'Lovable技术栈迁移',
                        content: '叫我果果探讨从Lovable(Vite+React)迁移到Next.js遇到的API调用问题',
                        source: '叫我果果'
                    },
                    {
                        title: 'Coze平台API调用',
                        content: '新一咨询如何调用Coze平台智能体的API，Es muss sein建议直接询问Coze的智能助手',
                        source: '新一'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor连接问题讨论',
                        content: 'https://forum.cursor.com/t/connection-failed-if-the-problem-persists-please-check-your-internet-connection-or-vpn/64673/34',
                        source: '贺铭扬'
                    },
                    {
                        title: 'Chatterbox-TTS项目',
                        content: 'https://github.com/petermg/Chatterbox-TTS-Extended - 支持长文本、多格式、本地运行',
                        source: 'Evan'
                    },
                    {
                        title: 'GitHub Desktop汉化',
                        content: 'https://github.com/cngege/GitHubDesktop2Chinese/releases/',
                        source: '新一'
                    },
                    {
                        title: 'Cloudflare Pages指南',
                        content: 'https://developers.cloudflare.com/pages/framework-guides/nextjs/',
                        source: 'Moore助教'
                    },
                    {
                        title: 'MCP插件GitHub',
                        content: 'interactive-feedback: https://github.com/noopstudios/interactive-feedback-mcp\nmcp-feedback-enhanced: https://github.com/Minidoracat/mcp-feedback-enhanced',
                        source: '前行、Chipen Yip'
                    },
                    {
                        title: 'AI工具System Prompts',
                        content: 'https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools',
                        source: '李澹归'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'TTS API成本对比',
                        content: '阿里云：较便宜\n抖音Seed：效果好，性价比高\nMinimax：中等价位\nElevenLabs：质量最高但较贵',
                        source: '银河星游'
                    },
                    {
                        title: 'Vercel套餐对比',
                        content: '免费版：10秒API超时限制\nPro版：$20/月，60秒超时\nEnterprise：自定义配置',
                        source: 'Moore助教'
                    },
                    {
                        title: 'Assembly AI费用',
                        content: '$50免费活动额度\n视频转录按分钟计费\n适合中小规模使用',
                        source: '进击的竹子'
                    },
                    {
                        title: 'Cursor模型消耗',
                        content: 'Claude 4.0 Sonnet：0.5-0.75倍请求\nGemini Flash 2.5：ask模式不消耗次数\n免费模型：GPT-4o-mini、Grok 3-mini',
                        source: '邓志彬'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Cursor连接失败怎么办？',
                        answer: '禁用HTTP/2设置，关闭梯子，或切换网络环境。参考官方论坛讨论帖',
                        source: '贺铭扬、Moore助教'
                    },
                    {
                        question: 'Stagewise插件无响应？',
                        answer: '可使用ClickVibe插件作为替代方案，功能更强大且持续更新',
                        source: '大铭🌱、任思曼'
                    },
                    {
                        question: 'Vercel部署后404错误？',
                        answer: '检查部署日志和本地构建，确认环境变量配置正确',
                        source: '袁气森林、良辰美'
                    },
                    {
                        question: '如何降低API调用成本？',
                        answer: '使用免费模型做初步分析，合理使用缓存，选择性价比高的API服务',
                        source: 'Moore助教'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'API密钥安全',
                        content: '继续强调.env.local配置的重要性，防止密钥泄露到GitHub，务必加入.gitignore',
                        type: 'warning',
                        source: '小明助教'
                    },
                    {
                        title: '野卡支付风险',
                        content: 'Namecheap等平台使用野卡可能导致账户冻结，需准备申诉材料',
                        type: 'warning',
                        source: 'Shine'
                    },
                    {
                        title: '免费额度到期',
                        content: 'Assembly AI等服务的免费额度有限，需提前规划后续方案',
                        type: 'info',
                        source: null
                    }
                ]
            }
        },
        summary: 'Cursor连接问题获解决方案，ClickVibe插件更新助力网页复刻，MCP配置指南发布提升效率',
        highlights: ['🔧 Cursor连接修复', '🎨 ClickVibe v0.2.5', '📚 MCP配置指南', '🎤 TTS API对比']
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-06-02 详细内容已更新');
    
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
parse20250602();