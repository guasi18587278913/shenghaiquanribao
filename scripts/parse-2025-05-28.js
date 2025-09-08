const fs = require('fs');
const path = require('path');

function parse20250528() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-05-28.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-05-28.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-complete-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-05-28',
        dayOfWeek: '周二',
        title: 'AI日报 - 2025-05-28',
        description: '今日讨论依旧活跃，V0.dev易用性获好评，Lovart.ai邀请码分享热潮，火山引擎免费额度受关注。项目涌现韩式色彩测试、哄老婆神器、梦境解析等创意应用。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'V0.dev获一致好评',
                        content: '学员普遍认为V0.dev比Bolt和Lovable更好用，错误少，$5免费额度充足，可一键部署至Vercel',
                        source: null
                    },
                    {
                        title: 'Lovart.ai邀请码热潮',
                        content: '刘小排老师发起，30+学员接力分享Lovart.ai邀请码，体现社群对新工具的探索热情',
                        source: null
                    },
                    {
                        title: '火山引擎免费API',
                        content: '大白心想事成分享火山引擎提供DeepSeek和豆包免费额度，用多少送多少，引发关注',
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
                        description: '错误少，比Bolt和Lovable更稳定',
                        usage: '免费额度$5相对充足，右上角Deploy按钮可一键连接Vercel部署',
                        highlight: '国内访问需VPN或绑定自定义域名',
                        isHot: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Lovable',
                        description: 'UI效果依然受肯定，但免费额度少',
                        usage: '一天5次请求，修复Bug消耗快',
                        highlight: 'Lenny\'s Newsletter兑换码涨价，月需额外$5',
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Lovart.ai',
                        description: '新工具引发分享热潮',
                        usage: '30+学员接力分享邀请码',
                        highlight: '邀请码共享池：invitationcode.xyz',
                        isNew: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: '火山引擎',
                        description: '提供DeepSeek和豆包免费额度',
                        usage: '用多少送多少，包含UI优化模型',
                        highlight: '免费额度政策吸引大量关注',
                        isHot: true,
                        source: '大白心想事成'
                    },
                    {
                        type: 'tool',
                        name: 'Edge Canary',
                        description: 'Windows上Dia浏览器的平替',
                        usage: '功能体验佳，支持共享屏幕',
                        isNew: true,
                        source: 'Neo'
                    },
                    {
                        type: 'tool',
                        name: 'Cursor规则配置',
                        description: 'User Rules全局生效，Project Rules单项目生效',
                        usage: '通过规则文件控制AI行为，优化生成效果',
                        isUpdate: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Screen Studio',
                        description: '可能是小排老师使用的录屏软件',
                        usage: '专业录屏工具，效果优秀',
                        source: null
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor调试技巧',
                        content: '亿豪分享：让Cursor在页面上显示错误日志，快速定位和修复部署后的BUG',
                        source: '亿豪'
                    },
                    {
                        title: 'API Key配置安全',
                        content: '不要在Cursor聊天框直接粘贴API Key，应手动编辑.env.local文件并加入.gitignore',
                        source: null
                    },
                    {
                        title: 'Vercel自动部署',
                        content: 'GitHub代码更新后通过Webhook触发，或在Vercel项目设置中断开重连GitHub仓库',
                        source: null
                    },
                    {
                        title: '减少AI味的技巧',
                        content: '优化提示词、设定角色、参考AI写作航海材料或在生财有术搜索相关方案',
                        source: 'Moore助教'
                    },
                    {
                        title: 'Figma to HTML技巧',
                        content: 'Figma MCP + Stitch导出HTML，再用Cursor完美复制网页',
                        source: 'location'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'API成本对比',
                        content: 'Gemini API速度和性价比优秀，Replicate某些模型费用较高，DeepSeek V3通过硅基流动调用速度慢',
                        source: null
                    },
                    {
                        title: '语音API选择',
                        content: '微软Azure语音API新用户有免费额度，ElevenLabs API用于TTS功能',
                        source: '不晚'
                    },
                    {
                        title: 'AI歌曲生成',
                        content: 'api.v3.cm用于AI歌曲生成，但价格较贵',
                        source: 'location'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Git快速入门',
                        content: 'B站视频：https://www.bilibili.com/video/BV1i44y1e7hv/ 及配套PDF',
                        source: 'YJC'
                    },
                    {
                        title: 'V0官方文档',
                        content: 'https://vercel.com/docs/v0',
                        source: 'Moore助教'
                    },
                    {
                        title: 'AI开发工具导航',
                        content: 'https://www.aidevnest.com',
                        source: '阿漫'
                    },
                    {
                        title: '工具导航站',
                        content: 'https://shiptools.space/',
                        source: '屋顶的风筝'
                    },
                    {
                        title: 'Gemini和ElevenLabs API教程',
                        content: 'https://gwlxqear42r.feishu.cn/wiki/VQM8wPSLDi4o8CkJfvlc7DHYnSe',
                        source: '星吟'
                    },
                    {
                        title: '免费录屏软件',
                        content: 'oCamPortable - 无广告免费录屏',
                        source: '天青色等烟雨'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'V0.dev费用',
                        content: '免费额度：$5\n部署：免费连接Vercel\n优势：错误少，稳定性高',
                        source: null
                    },
                    {
                        title: 'Lovable订阅',
                        content: '免费额度：每天5次请求\nLenny\'s Newsletter：涨价，月需额外$5\n问题：修复Bug消耗快',
                        source: null
                    },
                    {
                        title: 'API成本优化',
                        content: '火山引擎：免费额度，用多少送多少\nGemini：速度快，性价比高\nReplicate：某些模型费用较高',
                        source: null
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Cursor自动配置了不相关的API怎么办？',
                        answer: '检查API配置，正确设置Base URL。如OpenRouter需要配置正确的Base URL地址',
                        source: null
                    },
                    {
                        question: 'Vercel每日部署次数有限制吗？',
                        answer: '是的，免费版每日部署限制100次。可以通过优化部署策略或升级计划解决',
                        source: null
                    },
                    {
                        question: 'AI生成的文案有"AI味"怎么办？',
                        answer: '优化提示词、设定具体角色、参考AI写作航海材料，或在生财有术搜索相关解决方案',
                        source: null
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'API Key安全提醒',
                        content: '切勿在Cursor聊天框直接粘贴API Key，应手动编辑.env.local文件。确保.gitignore包含.env.local',
                        type: 'warning',
                        source: null
                    },
                    {
                        title: '部署次数限制',
                        content: 'Vercel免费版每日部署限制100次，频繁调试可能触发限制',
                        type: 'info',
                        source: null
                    }
                ]
            }
        },
        summary: 'V0.dev获一致好评，Lovart.ai邀请码分享热潮，火山引擎免费API受关注',
        highlights: [
            '🌟 V0.dev稳定好用',
            '🔥 Lovart.ai邀请码热潮',
            '💰 火山引擎免费额度'
        ]
    };
    
    // 添加部分精选项目
    const projects = [
        '🧸 Chubby㋡：韩式色彩测试',
        '智昊｜回家吃饭：哄老婆神器',
        'location：AI生成歌曲',
        'droidHZ：浏览器在线录屏',
        '刘帅：云看日落(全球摄像头直播)'
    ];
    
    // 保存文件
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-05-28 完整内容已更新');
    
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
parse20250528();