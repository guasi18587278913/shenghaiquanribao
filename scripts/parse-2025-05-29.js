const fs = require('fs');
const path = require('path');

function parse20250529() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-05-29.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-05-29.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-complete-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-05-29',
        dayOfWeek: '周三',
        title: 'AI日报 - 2025-05-29',
        description: '今日焦点集中在API密钥安全管理、技术栈迁移（React到Next.js）、Cursor高级用法（MCP）等。晚间学员分享"0代码0英语基础新手第一个AI Demo"引发热烈讨论。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'API密钥安全成焦点',
                        content: '多位学员和助教深入讨论.env.local文件和.gitignore的正确使用，避免API Key泄露到GitHub',
                        source: null
                    },
                    {
                        title: 'Cursor MCP扩展技巧',
                        content: '银河星游分享interactive-feedback-mcp，可将Cursor单次调用扩展为3-5次，引发关注',
                        source: null
                    },
                    {
                        title: '技术栈迁移讨论',
                        content: '多位学员探讨将Lovable项目(React+Vite)迁移到Next.js的需求和实践方法',
                        source: null
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Lovable技术栈',
                        description: '默认React+Vite，但可指定Next.js',
                        usage: '学员探讨迁移至Next.js的方法，Moore助教分享修复网站演示视频',
                        highlight: '8分钟修复糟糕网站演示获好评',
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'V0.dev',
                        description: '生成速度快，免费额度优于Bolt',
                        usage: '蒙奇用其生成Emotion Balloon原型，大白心想事成等多人称赞',
                        highlight: '对比Bolt优势明显',
                        isHot: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Cursor Rules',
                        description: '配置规则控制AI行为',
                        usage: 'Moore助教分享官方文档，许则指出.cursorrules已过时',
                        highlight: '全局Rules与项目Rules区别明确',
                        isUpdate: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Cursor MCP扩展',
                        description: '扩展Cursor请求次数',
                        usage: 'interactive-feedback-mcp可将单次调用扩展为3-5次',
                        highlight: 'Review-Gate也可扩展请求次数',
                        isNew: true,
                        source: '银河星游'
                    },
                    {
                        type: 'tool',
                        name: 'Screen Studio',
                        description: '专业录屏软件',
                        usage: '小排老师使用的录屏工具，效果专业',
                        source: 'Moore助教'
                    },
                    {
                        type: 'tool',
                        name: 'Augment Code',
                        description: 'AI编程辅助工具',
                        usage: 'xfq159反馈注册后遇到问题',
                        isNew: true,
                        source: null
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'API密钥安全管理',
                        content: '使用.env.local存储密钥，确保.gitignore包含该文件。Min分享用于隐藏API的Cursor提示词Markdown文件',
                        source: null
                    },
                    {
                        title: '调试方法论',
                        content: '金子分享"二分法/逐步回退法"等前端调试术语。Moore建议先用ask模式理解问题，再用agent模式执行',
                        source: null
                    },
                    {
                        title: '实时数据更新方案',
                        content: '小排老师提及Webhook、SSE、WebSocket等优于轮询的方案。半尘指出Next.js用SSE比WebSocket简单',
                        source: null
                    },
                    {
                        title: 'Git配置技巧',
                        content: '小明助教详解GitHub账号与Cursor账号邮箱不一致的解决方案，核心是Git配置',
                        source: '小明助教'
                    },
                    {
                        title: 'Vercel部署排错',
                        content: '遇到"A commit author is required"错误，通过新建项目解决。建议先本地build排查问题',
                        source: null
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'IP质量检测工具',
                        content: 'IPQuality脚本可检测IP质量，对使用海外服务重要',
                        source: 'shine_forever'
                    },
                    {
                        title: 'Namecheap账户风控',
                        content: '使用野卡购买域名可能导致账户被锁',
                        source: '七天假'
                    },
                    {
                        title: 'Replicate模型调用',
                        content: '需要正确配置version字段，否则API调用会出错',
                        source: null
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor使用技巧',
                        content: 'Bilibili教程：Cursor新功能及使用技巧',
                        source: '蒙奇'
                    },
                    {
                        title: 'Supabase配置总结',
                        content: '配置踩坑经验分享飞书文档',
                        source: 'kingy123'
                    },
                    {
                        title: 'IP质量检测脚本',
                        content: 'https://github.com/xykt/IPQuality',
                        source: 'shine_forever'
                    },
                    {
                        title: 'Cursor扩展工具',
                        content: 'Review-Gate：https://github.com/LakshmanTurlapati/Review-Gate',
                        source: '袁气森林'
                    },
                    {
                        title: 'interactive-feedback-mcp',
                        content: 'https://github.com/noopstudios/interactive-feedback-mcp - 扩展Cursor调用次数',
                        source: '银河星游'
                    },
                    {
                        title: '提高产品成功率文章',
                        content: '刘小排老师文章《如何提高做产品的成功率？》',
                        source: '陈旭'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'V0.dev成本',
                        content: '免费额度：$5\n优势：错误少，速度快\n对比：明显优于Bolt',
                        source: null
                    },
                    {
                        title: 'Cursor扩展技巧',
                        content: 'MCP扩展：单次调用扩展3-5次\n工具：interactive-feedback-mcp\n效果：有效节省请求次数',
                        source: null
                    },
                    {
                        title: 'API调用成本',
                        content: 'DeepSeek：适合文案生成\nReplicate：GPT文生图模型成本较高\nOpenRouter：连接可能需要VPN',
                        source: null
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Lovable项目如何迁移到Next.js？',
                        answer: '使用Claude 4可以成功迁移技术栈，需要理解React+Vite与Next.js的差异',
                        source: null
                    },
                    {
                        question: 'Cursor中V0 API报错怎么办？',
                        answer: '可能是额度或订阅问题，春天里分享了使用Gemini Pro的解决方案',
                        source: null
                    },
                    {
                        question: 'GitHub账号与Cursor账号邮箱不一致？',
                        answer: '核心是Git配置，通过git config配置用户信息即可解决',
                        source: null
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'API密钥泄露风险',
                        content: '必须使用.env.local存储密钥，确保.gitignore正确配置，避免密钥上传到GitHub',
                        type: 'warning',
                        source: null
                    },
                    {
                        title: '野卡购买域名风险',
                        content: '在Namecheap使用野卡购买域名可能导致账户被锁定',
                        type: 'warning',
                        source: null
                    }
                ]
            }
        },
        summary: 'API密钥安全管理成焦点，Cursor MCP扩展技巧分享，技术栈迁移讨论热烈',
        highlights: [
            '🔒 API密钥安全管理',
            '🚀 Cursor扩展3-5倍',
            '🔄 技术栈迁移实践'
        ]
    };
    
    // 添加部分精选项目
    const projects = [
        '许则：儿童定制童话故事网站 Fable Spinner Tales',
        '七天假：小红书AI工具箱',
        'Lava：首席穿搭师2.0 - DeepSeek+即梦API',
        '小山羊：Are We Close? 聊天记录情感分析',
        'A米：好好说话高情商训练器 - 支持语音'
    ];
    
    // 保存文件
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-05-29 完整内容已更新');
    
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
parse20250529();