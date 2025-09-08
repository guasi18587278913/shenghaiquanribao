const fs = require('fs');
const path = require('path');

function parse20250526() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-05-26.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-05-26.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-complete-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-05-26',
        dayOfWeek: '周日',
        title: 'AI日报 - 2025-05-26',
        description: '今日学员们积极分享项目进展，涌现了许多创意应用。技术讨论聚焦于API选择与调用、前端框架选择与部署、AI辅助编程工具使用。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: '创意应用大爆发',
                        content: '涌现了AI鼓励师、垃圾分类助手、社恐助手、PUA反击助手、儿童游戏、职业规划工具等30+个创意应用',
                        source: null
                    },
                    {
                        title: 'V0/Lovable vs Bolt对比',
                        content: '普遍反馈V0和Lovable在生成和修复BUG方面体验优于Bolt。Lovable被赞"一键到底"，对新手友好',
                        source: null
                    },
                    {
                        title: '多API调用技巧',
                        content: '式钦同学的"反PUA助手"通过将判断和生成拆分为两次API调用，成功解决单次调用超时问题',
                        source: null
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'V0.dev',
                        description: '在生成和修复BUG方面体验优秀',
                        usage: '建议先用V0搭建框架和统一风格，再用Cursor细化',
                        highlight: '对新手友好，UI生成质量高',
                        isHot: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Lovable',
                        description: '被赞"一键到底"，生成体验流畅',
                        usage: '适合快速原型开发，对新手特别友好',
                        highlight: '修复BUG能力强，部署简单',
                        isHot: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Same.new',
                        description: '李江同学反馈其在API调用方面一次成型',
                        usage: '体验稳定，适合需要API集成的项目',
                        isNew: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Stitch',
                        description: '用于UI优化，效果好',
                        usage: '生成速度可能较慢，但质量高',
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Cursor更新',
                        description: 'Claude 4.0/3.7模型选择策略',
                        usage: '编程选Claude 4.0/3.7，UI审美调整3.7有优势，O3模型用于对话推理',
                        highlight: 'Max模式消耗快，需谨慎使用。通过MCP（Figma MCP）可抵扣快速请求次数',
                        isUpdate: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'QQ浏览器Agent',
                        description: '获得学员好评，功能惊艳',
                        usage: 'AI辅助功能强大',
                        isNew: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Dia浏览器',
                        description: '翻译功能更新',
                        usage: '自带翻译（右键，需在设置中将语言设为中文），可安装Chrome插件',
                        highlight: '可能需要特定节点（如美国）或全局VPN',
                        source: null
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'API速度优化技巧',
                        content: '模型选择：Gemini Flash、GPT-4.1速度快，DeepSeek V3较慢。流式输出适用于长内容。加入进度条改善等待体验',
                        source: null
                    },
                    {
                        title: '多API调用实践',
                        content: '式钦同学的"反PUA助手"将判断程度和生成回答拆分为两次API调用，解决超时问题',
                        source: null
                    },
                    {
                        title: '项目迭代流程',
                        content: '先用Bolt/V0/Lovable生成原型，再下载代码到本地，使用Cursor进行细化和功能完善',
                        source: null
                    },
                    {
                        title: '部署方案对比',
                        content: 'Vercel对Next.js支持最好但需VPN访问，Netlify可直接访问，Cloudflare对Next.js支持不完善',
                        source: null
                    },
                    {
                        title: 'API Key管理',
                        content: '使用.env.local文件存储API Key，并将其加入.gitignore以避免上传到GitHub',
                        source: null
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'OpenRouter服务',
                        content: 'OpenRouter被多次推荐，支持模型多、支付相对方便。但DeepSeek V3免费版有结果重复问题',
                        source: null
                    },
                    {
                        title: '火山引擎DeepSeek',
                        content: '火山引擎的DeepSeek速度较快，成为速度优化的选择之一',
                        source: null
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: '免费微软账号',
                        content: '免费微软账号及改密教程',
                        source: '书虫'
                    },
                    {
                        title: 'fal.ai额度',
                        content: 'fal.ai $50信用额度（通过aiengineerpack.com，需老Github号）',
                        source: '浮生'
                    },
                    {
                        title: 'Cursor使用技巧',
                        content: '饼干关于Cursor使用技巧的知识星球文章：https://wx.zsxq.com/topic/5125411415154154',
                        source: '星吟'
                    },
                    {
                        title: 'Figma MCP技巧',
                        content: 'Figma MCP + stitch导出HTML源代码，让Cursor完美复制网页：https://mcp.so/server/Figma-Context-MCP/GLips',
                        source: 'location'
                    },
                    {
                        title: '工具对比文章',
                        content: 'Bolt vs V0 vs Lovable对比：https://articles.zsxq.com/id_3v7i3ps3cr9h.html',
                        source: '武晓亮'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'API成本分析',
                        content: '计费模式：按量付费，类似水电费\nOpenRouter：DeepSeek V3免费版有结果重复问题\n麻雀API：书虫同学提供测试额度',
                        source: null
                    },
                    {
                        title: 'Cursor使用成本',
                        content: 'Max模式：消耗请求次数快\n优化建议：设置消费上限，谨慎使用\n替代方案：通过MCP（Figma MCP）抵扣快速请求次数',
                        source: null
                    },
                    {
                        title: '硬件价格',
                        content: 'Mac Mini M4：京东教育优惠、PDD等渠道有低价\n推荐配置：16G+内存',
                        source: '天辉'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Bolt部署失败怎么办？',
                        answer: 'Bolt常出现部署失败、API调用问题（如中文字符导致header问题）、白屏等。建议改用V0或Lovable',
                        source: null
                    },
                    {
                        question: '如何优化API响应速度？',
                        answer: '选择快速模型（Gemini Flash、GPT-4.1），使用流式输出，添加加载动效改善用户体验',
                        source: null
                    },
                    {
                        question: 'Vercel域名国内无法访问？',
                        answer: 'Vercel生成的.vercel.app域名国内需VPN访问。可绑定自定义域名或使用Netlify作为替代',
                        source: null
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude 4过度修改',
                        content: 'Claude 4有时会"过度修改"代码，建议明确指令范围，使用Rules功能规范AI行为',
                        type: 'warning',
                        source: null
                    },
                    {
                        title: 'API Key安全',
                        content: '使用.env.local存储API Key，必须加入.gitignore，避免上传到GitHub造成泄露',
                        type: 'warning',
                        source: null
                    }
                ]
            }
        },
        summary: '创意应用大爆发，V0/Lovable体验优于Bolt，多API调用技巧分享',
        highlights: [
            '🔥 30+创意应用涌现',
            '🛠 V0/Lovable成主流选择',
            '💡 多API调用解决超时'
        ]
    };
    
    // 添加部分学员项目作为案例
    const projects = [
        '式钦：反PUA助手 - 多API调用解决超时',
        '李江：AI产品创意生成器 - 获好评',
        'Viola：小基数女性薄肌训练规划 - UI获赞',
        '飞：宇宙灵感签 - UI设计出色',
        'ZhuangXX：SASS Master Pro - 吵架包赢升级版'
    ];
    
    // 保存文件
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-05-26 完整内容已更新');
    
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
parse20250526();