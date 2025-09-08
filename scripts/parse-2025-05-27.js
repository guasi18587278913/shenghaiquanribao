const fs = require('fs');
const path = require('path');

function parse20250527() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-05-27.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-05-27.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-complete-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-05-27',
        dayOfWeek: '周一',
        title: 'AI日报 - 2025-05-27',
        description: '今日讨论热度不减，项目方面"吵架包赢"、"实时工资计算器"等应用持续涌现。技术讨论集中在Lovable、V0.dev、Bolt等工具选择，以及Gemini Flash的速度与成本优势。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Gemini Flash速度优势',
                        content: 'Gemini Flash 2.0/2.5被多位学员推荐，GavinHawk分享其比DeepSeek V3快3-9倍且更便宜',
                        source: null
                    },
                    {
                        title: 'Lovable美化技巧',
                        content: '助教Moore分享提升Lovable美观度技巧：Figma to Lovable、集成组件、AI生成提示词、官方手册等',
                        source: null
                    },
                    {
                        title: '群聊信息收集网站2.0',
                        content: 'Neo制作的群聊信息收集网站(fomofree.space)受到高度评价，成为重要知识沉淀工具',
                        source: null
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Lovable',
                        description: '依然是热门选择，学员分享许多精美应用',
                        usage: '助教Moore分享美化技巧：Figma to Lovable、集成组件、AI提示词、官方手册、Reddit社群',
                        highlight: '免费额度讨论、Lenny\'s Newsletter兑换码涨价、UI颜色异常问题',
                        isHot: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'V0.dev',
                        description: '$5免费额度及截图生成UI能力受好评',
                        usage: '部署网站国内访问需VPN，支持版本回滚',
                        highlight: '更新内容后重新部署(redeploy)问题',
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Bolt',
                        description: 'API调用和部署报错多、不稳定',
                        usage: '部分学员转向V0或Lovable',
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Same.new',
                        description: '代码下载需升级会员',
                        usage: '可通过上传到GitHub解决下载限制',
                        isNew: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Cursor计费与模型',
                        description: 'Claude 4模型频繁提示"in high demand"',
                        usage: '编程主力用Claude 4，UI审美3.7版本，对话推理用O3，头脑风暴用Gemini 2.5 Pro',
                        highlight: '支付宝购买后仍提示付费问题(重装解决)',
                        isUpdate: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'NoCode.cn',
                        description: '美团出品的零代码应用生成工具',
                        usage: '作为新的原型工具选择',
                        isNew: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Gemini Flash 2.0/2.5',
                        description: '速度快且成本低，比DeepSeek V3快3-9倍',
                        usage: 'Google AI Studio可免费使用',
                        highlight: '成为API速度优化首选',
                        isHot: true,
                        source: null
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'API Key安全管理',
                        content: '使用.env.local文件存储，加入.gitignore避免上传GitHub。Vercel部署需在环境变量中配置',
                        source: null
                    },
                    {
                        title: 'Cursor上下文管理',
                        content: '长时间对话可能丢失上下文，建议用MD文档记录需求迭代。新项目需新开聊天窗口并@文件夹',
                        source: null
                    },
                    {
                        title: 'Vercel部署技巧',
                        content: '删除不必要的vercel.json中的build配置可解决部署报错。.vercel.app域名国内需VPN，建议绑定自定义域名',
                        source: null
                    },
                    {
                        title: '模型选择策略',
                        content: 'Gemini 2.5 Pro适合头脑风暴，Claude 4适合编程，O3适合对话推理，GPT 4o image-1适合图像生成',
                        source: 'Moore助教'
                    },
                    {
                        title: '域名购买注意',
                        content: '避免购买三级域名(如*.it.com)，DNS配置权限不在用户手中，难以绑定Vercel',
                        source: 'T H'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'X(Twitter) API替代方案',
                        content: '官方API成本高昂，可考虑twitterapi.io、爬虫或浏览器插件作为替代',
                        source: null
                    },
                    {
                        title: 'TTS与视频生成API',
                        content: 'TTS可用Replicate或Google，视频生成D-ID效果好，Canva API可作为FFmpeg替代',
                        source: null
                    },
                    {
                        title: '即梦API低成本方案',
                        content: 'dmxapi.cn提供低成本图像生成API接口',
                        source: '李澹归'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Lovable官方资源',
                        content: '官方文档、提示词手册、Prompt Assistant GPT、Reddit社群',
                        source: 'Moore助教'
                    },
                    {
                        title: '群聊信息收集网站',
                        content: 'https://www.fomofree.space/ - Neo制作的2.0版，方便知识沉淀和快速查阅',
                        source: 'Neo'
                    },
                    {
                        title: 'AI学习飞书文档',
                        content: 'https://aigcstudy.feishu.cn/wiki/Q1pcw5lUzigo8qks0pncZfrunmv',
                        source: '来来说AI'
                    },
                    {
                        title: '免费视频素材',
                        content: 'https://pixabay.com/zh/videos/',
                        source: '国际范～'
                    },
                    {
                        title: '域名价格查询',
                        content: 'https://zh-hans.tld-list.com/',
                        source: '笑声'
                    },
                    {
                        title: '硅基流动邀请码',
                        content: 'ZQVmyCZD - 可获赠额度',
                        source: '小北'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Lovable付费方案',
                        content: 'Lenny\'s Newsletter兑换码：已涨价，每月需额外支付5美元\n免费额度：有限，修复Bug消耗快',
                        source: null
                    },
                    {
                        title: 'API成本对比',
                        content: 'Gemini Flash：速度快且便宜\nDeepSeek V3：某些场景速度慢\nOpenRouter：有免费额度但可能有限制',
                        source: null
                    },
                    {
                        title: '开发工具费用',
                        content: 'V0.dev：$5免费额度\nSame.new：代码下载需会员\nCursor：Fast requests计费方式',
                        source: null
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Claude 4总是提示"in high demand"怎么办？',
                        answer: '可以切换到Claude 4 Sonnet或使用Gemini 2.5 Pro作为替代。也可以在不同时段尝试',
                        source: null
                    },
                    {
                        question: 'Vercel部署失败提示"Failed to commit and push"？',
                        answer: '检查vercel.json配置，删除不必要的build配置。确认环境变量正确配置',
                        source: null
                    },
                    {
                        question: 'API Key上传到GitHub了怎么办？',
                        answer: '立即在服务商处重新生成新的API Key，旧的会失效。确保.env.local在.gitignore中',
                        source: null
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'API Key安全风险',
                        content: '务必将API Key存储在.env.local并加入.gitignore，避免泄露到GitHub。一旦泄露立即重新生成',
                        type: 'warning',
                        source: null
                    },
                    {
                        title: '三级域名陷阱',
                        content: '避免购买*.it.com等三级域名，DNS配置权限不在用户手中，无法正常绑定到Vercel等平台',
                        type: 'warning',
                        source: null
                    }
                ]
            }
        },
        summary: 'Gemini Flash速度优势明显，Lovable美化技巧分享，群聊信息收集网站2.0上线',
        highlights: [
            '⚡ Gemini Flash快3-9倍',
            '🎨 Lovable美化技巧',
            '📚 知识沉淀平台上线'
        ]
    };
    
    // 添加部分精选项目
    const projects = [
        '李荣禄：朋友圈文案生成器 - 获小排老师好评',
        'DieselNiu：3D模拟飞机游戏',
        'Neo：群聊信息收集网站2.0版',
        '薰衣草：深海圈课程进度查询 - 实用性获赞',
        'GavinHawk：吵架回应语音版 - 速度优化'
    ];
    
    // 保存文件
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-05-27 完整内容已更新');
    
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
parse20250527();