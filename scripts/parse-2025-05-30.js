const fs = require('fs');
const path = require('path');

function parse20250530() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-05-30.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-05-30.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-complete-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-05-30',
        dayOfWeek: '周四',
        title: 'AI日报 - 2025-05-30',
        description: '今日重点聚焦Cursor深度使用技巧(Rules、MCP插件)、API资源分享(视频转录、图像生成)、开发提效工具。大铭分享ClickVibe插件获好评。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'ClickVibe插件发布',
                        content: '大铭🌱自研Chrome插件，可拾取网页元素生成Cursor Prompt，方便复刻网页，连续更新三版',
                        source: null
                    },
                    {
                        title: 'Flux Kontext Pro推荐',
                        content: 'Moore助教大力推荐"史上最强图像生成模型"，效果媲美GPT-image-1且无需组织认证',
                        source: null
                    },
                    {
                        title: 'Cursor MCP插件提效',
                        content: '银河星游分享interactive-feedback-mcp配置，可扩展单次请求为3-5轮对话',
                        source: null
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'ClickVibe插件',
                        description: '网页元素转Prompt工具',
                        usage: '拾取任意网页元素生成Cursor Prompt，方便复刻网页',
                        highlight: '连续更新v0.2.1到v0.2.3版本',
                        isNew: true,
                        source: '大铭🌱'
                    },
                    {
                        type: 'tool',
                        name: 'Cursor Rules进阶',
                        description: '通过/gen cursor rule自动生成规则',
                        usage: 'Moore助教分享官方文档和社区规则目录cursor.directory',
                        highlight: '可控制Stagewise等插件行为',
                        isUpdate: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Assembly AI',
                        description: 'YouTube视频转录工具',
                        usage: '先提取音频再STT，有$50免费活动额度',
                        highlight: '效果稳定，适合视频内容分析',
                        source: '进击的竹子'
                    },
                    {
                        type: 'tool',
                        name: 'yt-dlp',
                        description: 'Python库，免费提取YouTube字幕',
                        usage: '开源免费方案，适合批量处理',
                        source: '不晚'
                    },
                    {
                        type: 'tool',
                        name: 'Flux Kontext Pro',
                        description: '史上最强图像生成模型之一',
                        usage: '效果媲美GPT-image-1，无需组织认证，可在Replicate或官网使用',
                        highlight: 'Black Forest Labs出品',
                        isHot: true,
                        source: 'Moore助教'
                    },
                    {
                        type: 'tool',
                        name: 'PockytShop',
                        description: '支付宝小程序，充值美区Apple ID',
                        usage: '国内用户充值海外账号的便捷方案',
                        source: 'DieselNiu'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor免费模型技巧',
                        content: '邓志彬实测gemini-2.5-flash-preview-04-17在ask模式下不消耗付费次数',
                        source: '邓志彬'
                    },
                    {
                        title: 'API集成测试',
                        content: '进击的竹子建议集成新API前使用Postman进行接口测试',
                        source: '进击的竹子'
                    },
                    {
                        title: 'Git版本控制重要性',
                        content: 'Moore助教强调AI辅助编程时Git对于回滚不当修改至关重要',
                        source: 'Moore助教'
                    },
                    {
                        title: 'Cursor使用策略',
                        content: '先用ask模式配合免费模型分析问题，再切换agent模式执行；复杂修改先让AI提供思路',
                        source: 'Moore助教'
                    },
                    {
                        title: '处理AI卡顿',
                        content: '小明助教建议直接询问AI"你卡住了吗"来处理幻觉或卡顿',
                        source: '小明助教'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'DeepSeek R1更新',
                        content: '性能获关注，但小排老师认为在复杂逻辑上仍有不足',
                        source: null
                    },
                    {
                        title: '即梦API活动即将结束',
                        content: '李澹归提醒免费活动即将结束，用于漫画生成效果好',
                        source: '李澹归'
                    },
                    {
                        title: 'SSL证书方案',
                        content: 'Vercel和Cloudflare提供免费SSL，无需单独购买',
                        source: 'Moore助教'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor Rules资源',
                        content: '官方文档：https://docs.cursor.com/context/rules\n社区目录：https://cursor.directory/',
                        source: 'Moore助教'
                    },
                    {
                        title: 'Gemini视频理解',
                        content: 'https://ai.google.dev/gemini-api/docs/video-understanding?hl=zh-cn',
                        source: 'Moore助教'
                    },
                    {
                        title: 'interactive-feedback-mcp',
                        content: 'https://github.com/noopstudios/interactive-feedback-mcp - MAC环境配置命令齐全',
                        source: '银河星游'
                    },
                    {
                        title: 'Suno音乐API',
                        content: 'https://github.com/gcui-art/suno-api/blob/main/README_CN.md',
                        source: 'Xyy-QQQ'
                    },
                    {
                        title: '群聊历史智能搜索',
                        content: 'https://chat.shenhaiquan.org/',
                        source: '袁气森林'
                    },
                    {
                        title: '1美金/月住宅ISP',
                        content: 'https://wm1881zs6s.feishu.cn/docx/TXsadzLkXog9QixeoGtccwKWnxe',
                        source: 'Wendy'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'API费用对比',
                        content: 'Assembly AI：$50免费额度\nFlux Kontext Pro：Replicate按次计费\nGPT-image-1：需组织认证',
                        source: null
                    },
                    {
                        title: 'Cursor模型计费',
                        content: 'Claude 4.0 Sonnet：0.5-0.75倍请求\n免费模型：Gemini Flash 2.0/2.5、GPT-4o-mini、Grok 3-mini\nask模式：部分模型不消耗次数',
                        source: null
                    },
                    {
                        title: '域名与SSL',
                        content: 'Spaceship.com：支持支付宝\ntld-list.com：域名比价\nSSL证书：Vercel/Cloudflare免费提供',
                        source: null
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Cursor中Git同步问题怎么解决？',
                        answer: 'Max、Lin等学员建议使用GitHub Desktop作为备选方案，确保Git配置正确',
                        source: null
                    },
                    {
                        question: 'GPT-image-1需要组织认证吗？',
                        answer: '是的，需要组织认证。Moore助教推荐使用Flux Kontext Pro作为替代',
                        source: null
                    },
                    {
                        question: '如何提取YouTube视频内容？',
                        answer: '可用Assembly AI（有$50额度）或免费的yt-dlp Python库提取字幕',
                        source: null
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'API Key安全管理',
                        content: '继续强调.env.local存储、.gitignore配置的重要性，避免密钥泄露',
                        type: 'warning',
                        source: null
                    },
                    {
                        title: '免费额度到期提醒',
                        content: '即梦API等免费活动即将结束，需要提前规划替代方案',
                        type: 'info',
                        source: null
                    }
                ]
            }
        },
        summary: 'ClickVibe插件助力网页复刻，Flux Kontext Pro图像生成获推荐，Cursor MCP插件提效明显',
        highlights: [
            '🔧 ClickVibe网页复刻',
            '🎨 Flux Kontext Pro',
            '⚡ Cursor扩展3-5倍'
        ]
    };
    
    // 添加部分精选项目
    const projects = [
        'ClickVibe插件 - 大铭🌱自研网页元素转Prompt工具',
        'Assembly AI视频转录 - $50免费额度',
        'interactive-feedback-mcp - 扩展Cursor对话',
        '群聊历史智能搜索助手 - 袁气森林',
        'Shadcn UI最佳实践文档 - 李江'
    ];
    
    // 保存文件
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-05-30 完整内容已更新');
    
    // 统计
    let total = 0;
    for (const [key, section] of Object.entries(jsonData.sections)) {
        const count = section.parsed.length;
        total += count;
        console.log(`  ${key}: ${count} 项`);
    }
    console.log(`  总计: ${total} 项内容`);
    console.log('\n📱 部分精选项目：');
    projects.forEach(p => console.log(`  • ${p}`));
}

// 执行
parse20250530();