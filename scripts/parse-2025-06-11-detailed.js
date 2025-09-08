const fs = require('fs');
const path = require('path');

function parse20250611() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-06-11.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-06-11.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-06-11',
        dayOfWeek: '周二',
        title: 'AI日报 - 2025-06-11',
        description: '今日亮点：终端练习器创新学习法获赞，PUA式支付调试法成功案例，多个MVP项目集中展示，Vercel部署和API调用问题深度解决。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: '终端练习器学习法',
                        content: '用在线终端模拟器让Claude出题，每步截图获得即时反馈，被誉为绝佳学习思路',
                        source: '车'
                    },
                    {
                        title: 'PUA式支付调试成功',
                        content: '通过精准提问、工具组合、让Cursor自测等方法，不懂代码也成功调通支付',
                        source: '亿豪'
                    },
                    {
                        title: '网页截图王插件上线',
                        content: 'Chrome插件集成微信登录支付，为插件商业化提供范本',
                        source: '码叔编程'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: '网页截图王插件',
                        description: 'Chrome截图插件',
                        usage: 'https://q.s8jd.com/64 支持多种截图模式，集成微信登录支付',
                        highlight: '商业化范本',
                        isNew: true,
                        source: '码叔编程'
                    },
                    {
                        type: 'tool',
                        name: '字节火山PromptPilot',
                        description: 'Prompt工具',
                        usage: 'https://promptpilot.volcengine.com 目前可免费订阅',
                        highlight: '免费订阅',
                        isHot: true,
                        source: '交流1群学员'
                    },
                    {
                        type: 'tool',
                        name: 'JSLinux',
                        description: '在线终端模拟器',
                        usage: 'https://bellard.org/jslinux 用于终端练习学习法',
                        highlight: '创新学习工具',
                        isHot: true,
                        source: '车'
                    },
                    {
                        type: 'tool',
                        name: 'O3-pro',
                        description: '强大AI助手',
                        usage: '解决复杂问题，直接生成可在Vercel跑通的代码',
                        highlight: '代码生成强大',
                        source: '多位学员'
                    },
                    {
                        type: 'tool',
                        name: 'Claude Web',
                        description: '原型设计利器',
                        usage: '做原型交互效果比Bolt、Lovable、V0更好，一次击中需求',
                        highlight: '原型设计首选',
                        source: '王珣'
                    },
                    {
                        type: 'tool',
                        name: 'Manus',
                        description: 'AI视频生成器',
                        usage: '制作AI视频网站，配合Cursor使用效果好',
                        highlight: '视频生成',
                        isNew: true,
                        source: '交流1群学员'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'PUA式支付调试法',
                        content: '精准提问让Cursor创建调试弹窗，工具组合用O3获取深度方案，让Cursor自测自己的代码',
                        source: '亿豪'
                    },
                    {
                        title: 'TUN模式解决API超时',
                        content: '浏览器能访问不代表命令行也被代理，需开启代理工具TUN模式或全局代理',
                        source: '莫默案例'
                    },
                    {
                        title: 'Vercel部署问题排查',
                        content: '检查package-lock.json、环境变量、本地next build、30分钟内查看日志',
                        source: '伟业等学员'
                    },
                    {
                        title: 'Windows开发环境优化',
                        content: '安装WSL或Git Bash、配置Cursor Rule生成PowerShell命令、使用Windows Terminal',
                        source: '小排老师'
                    },
                    {
                        title: '图表辅助代码重构',
                        content: '让Cursor生成流程图、DFD、UML序列图，导入excalidraw理解屎山代码',
                        source: '交流1群学员'
                    },
                    {
                        title: 'Claude Code跨目录操作',
                        content: '遇权限问题时先让Claude总结任务，手动开新窗口再继续执行',
                        source: '交流1群学员'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: '个人开发者vs大厂竞争',
                        content: 'AI Insight Radar虽是完整MVP但体验与O3-pro有差距，引发竞争思考',
                        source: '小排老师'
                    },
                    {
                        title: 'MVP项目集中爆发',
                        content: '任务分解器、AI视频生成、网页截图、饮品调制等多个项目同日上线',
                        source: '社群观察'
                    },
                    {
                        title: '啃内功重要性凸显',
                        content: '即使有AI也必须学内功，至少看懂AI在做什么，否则项目易卡死',
                        source: '七天假、李荣禄'
                    },
                    {
                        title: '手册更新播报机制',
                        content: '官方决定未来通过禁言群播报手册更新目录，方便查阅',
                        source: '官方通知'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: '告别拖延任务分解器',
                        content: 'https://rf-a598.vercel.app - 帮助分解任务克服拖延症',
                        source: '青雨'
                    },
                    {
                        title: 'AI视频生成网站',
                        content: 'https://ai-video-generator-one-alpha.vercel.app - 附详细复盘文章',
                        source: '交流1群学员'
                    },
                    {
                        title: 'AI饮品调制网站',
                        content: 'https://palmix3.vercel.app - 设计感获小排老师认可',
                        source: '交流2群学员'
                    },
                    {
                        title: 'AI Insight Radar',
                        content: 'https://aiinsightradar.com - 爬虫构建向量数据库提供调研服务',
                        source: '交流1群学员'
                    },
                    {
                        title: '终端练习器',
                        content: 'https://bellard.org/jslinux - 在线终端模拟器用于学习',
                        source: '车'
                    },
                    {
                        title: 'PromptPilot',
                        content: 'https://promptpilot.volcengine.com - 字节火山免费Prompt工具',
                        source: '交流1群学员'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: '字节PromptPilot',
                        content: '目前免费订阅\\n火山引擎出品\\n功能完整',
                        source: '交流1群'
                    },
                    {
                        title: '网页截图王定价',
                        content: '集成微信支付\\n插件商业化\\n具体价格需查看',
                        source: '码叔编程'
                    },
                    {
                        title: 'AI工具组合成本',
                        content: 'Claude做原型\\nCursor执行\\nO3解决难题\\n组合使用更高效',
                        source: '实践总结'
                    },
                    {
                        title: 'Vercel部署成本',
                        content: '免费额度够用\\n日志30分钟后消失\\n需及时查看',
                        source: '部署经验'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'DALL-E 3 API调用超时怎么办？',
                        answer: '开启代理工具TUN模式或全局代理，浏览器能访问不代表命令行也被代理',
                        source: '莫默、社群'
                    },
                    {
                        question: 'Vercel部署后登录失败如何排查？',
                        answer: '检查package-lock.json、环境变量、本地运行next build、30分钟内查看日志',
                        source: '伟业等学员'
                    },
                    {
                        question: 'Windows下Cursor命令失败怎么办？',
                        answer: '安装WSL或Git Bash，配置Cursor Rule生成PowerShell命令',
                        source: '小排老师'
                    },
                    {
                        question: '不懂代码如何调试支付功能？',
                        answer: '精准提问创建调试弹窗，用O3获取方案，让Cursor自测代码，PUA激励',
                        source: '亿豪'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'Vercel日志时效',
                        content: '日志超过30分钟自动消失，问题复现后需立即查看',
                        type: 'info',
                        source: '社群经验'
                    },
                    {
                        title: '网络代理配置',
                        content: '命令行工具需单独配置代理，TUN模式或全局代理必须开启',
                        type: 'warning',
                        source: '多位学员'
                    },
                    {
                        title: '内功学习必要性',
                        content: '过度依赖AI不学内功，项目容易从根基走偏或卡死',
                        type: 'warning',
                        source: '七天假等学员'
                    }
                ]
            }
        },
        summary: '终端练习器学习法和PUA式调试法成为今日亮点，多个MVP项目展示社群成果，技术难题获深度解决方案',
        highlights: ['🎓 终端练习器学习法', '💪 PUA式支付调试', '🚀 MVP项目爆发', '🔧 API超时解决']
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-06-11 详细内容已更新');
    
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
parse20250611();