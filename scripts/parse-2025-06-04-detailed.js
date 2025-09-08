const fs = require('fs');
const path = require('path');

function parse20250604() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-06-04.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-06-04.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-06-04',
        dayOfWeek: '周二',
        title: 'AI日报 - 2025-06-04',
        description: '今日重点：支付集成成最大难点，API选型经验分享深入，Vercel部署问题集中爆发，开发工作流方法论获认可。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'YouTube视频聚合站发布',
                        content: 'xiao天分享indiewatch.dev，自动抓取AI/SaaS频道，AI总结内容并提取关键点',
                        source: 'xiao天'
                    },
                    {
                        title: 'Creem支付集成难题',
                        content: '多位学员遇到Webhook调试问题，支付成功但用户状态未激活成共性难题',
                        source: 'HP等多位学员'
                    },
                    {
                        title: 'API选型踩坑总结',
                        content: 'SiliconFlow慢，OpenRouter不稳定，最终选择deepseek-chat兼顾中文效果和成本',
                        source: '匿名学员'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'indiewatch.dev',
                        description: 'YouTube视频精华聚合站',
                        usage: '自动抓取指定频道，过滤Shorts，AI总结内容，提取时间戳关键点',
                        highlight: '聚焦独立开发、SaaS、AI领域',
                        isNew: true,
                        source: 'xiao天'
                    },
                    {
                        type: 'tool',
                        name: 'natapp.cn',
                        description: '内网穿透工具',
                        usage: '本地调试支付Webhook必备，接收公网请求',
                        highlight: '解决本地环境接收不到Webhook问题',
                        source: '小明助教'
                    },
                    {
                        type: 'tool',
                        name: 'Neumorphism UI',
                        description: '新拟物风格UI设计',
                        usage: '海外流行的设计风格，提供视觉新思路',
                        highlight: 'Moore助教分享案例图',
                        isHot: true,
                        source: 'Moore助教'
                    },
                    {
                        type: 'tool',
                        name: 'deepseek-chat',
                        description: '中文效果好的API模型',
                        usage: '兼顾价格、速度和中文效果，适合中文内容生成',
                        highlight: '从多个API比较后的最优选',
                        source: '匿名学员'
                    },
                    {
                        type: 'tool',
                        name: 'Utool',
                        description: '信息管理工具',
                        usage: '高效整理收藏的工具和网站',
                        highlight: '解决信息过载问题',
                        source: '学员推荐'
                    },
                    {
                        type: 'tool',
                        name: 'bratgenerator.com',
                        description: '病毒式营销网站',
                        usage: '简单功能但高流量的网站模式参考',
                        highlight: '营销案例学习',
                        source: '匿名学员'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'API选型血泪史',
                        content: 'SiliconFlow速度慢->OpenRouter无法返回JSON格式->deepseek-chat最终选择，兼顾中文效果和性价比',
                        source: '匿名学员'
                    },
                    {
                        title: 'Webhook调试技巧',
                        content: '本地环境无法接收公网请求，需使用natapp.cn等内网穿透工具，检查Creem的Webhook日志排查问题',
                        source: '小明助教、HP'
                    },
                    {
                        title: 'Vercel部署玄学',
                        content: '删除vercel.json后反而部署成功，配置文件有时会产生意外影响',
                        source: '匿名学员'
                    },
                    {
                        title: '开发工作流三步',
                        content: '1.搞定数据结构 2.想明白任务流程 3.设计交互实现，这个顺序能让开发更清晰',
                        source: '良辰美助教'
                    },
                    {
                        title: 'Cursor PUA技巧',
                        content: '提问末尾加"你这么牛逼，肯定一次就能改好了，对吧？"会让Cursor更努力调试',
                        source: '交流2群学员'
                    },
                    {
                        title: '服务器性能排查',
                        content: '前端项目build时CPU高，运行期几乎不消耗，用ps -ef或htop排查具体进程',
                        source: '小排老师'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'Flux模型参数不一致',
                        content: '同样处理参考图片，不同模型参数名不同（image/input_image/image_prompt），使用需注意',
                        source: '交流2群学员'
                    },
                    {
                        title: '国内合规方案',
                        content: 'GPT-4o图片生成国内访问可考虑腾讯元宝或微软Azure OpenAI服务',
                        source: '学员讨论'
                    },
                    {
                        title: 'Landing Page集成策略',
                        content: '将原有功能移植到新模板项目中比反向操作更优，能统一设计风格',
                        source: '小排老师'
                    },
                    {
                        title: '域名后缀SEO影响',
                        content: '.com/.info/.org等不同后缀对SEO有潜在影响，选择需谨慎',
                        source: '交流2群讨论'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: '个人导航站模板',
                        content: 'https://indiehub.best/ - 整理航海中的有用链接和工具',
                        source: '良辰美助教'
                    },
                    {
                        title: '内网穿透工具',
                        content: 'https://natapp.cn/ - 本地调试Webhook必备',
                        source: '小明助教'
                    },
                    {
                        title: 'Cursor规则优化',
                        content: 'cursor.directory和GitHub仓库的通用规则提示词',
                        source: '良辰美助教'
                    },
                    {
                        title: 'Neumorphism UI案例',
                        content: '新拟物风格设计案例，海外流行趋势',
                        source: 'Moore助教'
                    },
                    {
                        title: '病毒营销案例',
                        content: 'bratgenerator.com - 简单功能高流量模式',
                        source: '学员分享'
                    },
                    {
                        title: 'indiewatch项目',
                        content: 'indiewatch.dev - YouTube视频聚合完整案例',
                        source: 'xiao天'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'API成本对比',
                        content: 'SiliconFlow：速度慢\nOpenRouter：不稳定\ndeepseek-chat：性价比最高',
                        source: '学员实测'
                    },
                    {
                        title: 'Replicate按次计费',
                        content: '图片处理API便宜\n按次付费模式\n适合低频调用',
                        source: '交流1群学员'
                    },
                    {
                        title: '工具会员选择',
                        content: 'Bolt.new vs V0会员\n需根据使用频率选择',
                        source: '交流2群讨论'
                    },
                    {
                        title: 'Webhook不用的代价',
                        content: '无法同步支付状态\n容易被钻空子\n必须集成Webhook',
                        source: '学员讨论'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '支付成功但用户状态未激活？',
                        answer: '检查Creem Webhook日志，本地调试需用natapp.cn接收公网请求，确认Webhook URL正确配置',
                        source: 'HP、小明助教'
                    },
                    {
                        question: 'Vercel部署后API响应错误？',
                        answer: '先打印完整错误信息，检查环境变量配置，注意本地与线上环境差异',
                        source: 'Moore助教'
                    },
                    {
                        question: '复杂项目如何开发？',
                        answer: '逐个功能开发，避免代码混乱，按数据结构->任务流程->交互实现的顺序',
                        source: '良辰美助教'
                    },
                    {
                        question: '前端需要学到什么程度？',
                        answer: '看得懂即可，理解逻辑优先于精通所有语法细节',
                        source: '交流2群'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '支付安全风险',
                        content: '不用Webhook将无法同步支付状态，容易被钻空子，必须正确集成',
                        type: 'danger',
                        source: '学员讨论'
                    },
                    {
                        title: '域名验证问题',
                        content: 'Spaceship购买域名后需验证邮箱，否则无法使用',
                        type: 'warning',
                        source: '交流2群'
                    },
                    {
                        title: '服务器资源监控',
                        content: '部署项目需监控CPU占用，build时会高耗资源',
                        type: 'info',
                        source: '小排老师'
                    }
                ]
            }
        },
        summary: '支付集成难题集中爆发，API选型经验总结深入，开发工作流方法论获认可',
        highlights: ['💳 支付集成攻坚', '🔄 API选型经验', '📊 工作流方法论', '🎨 新拟物UI']
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-06-04 详细内容已更新');
    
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
parse20250604();