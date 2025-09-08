const fs = require('fs');
const path = require('path');

function parse20250609() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-06-09.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-06-09.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-06-09',
        dayOfWeek: '周日',
        title: 'AI日报 - 2025-06-09',
        description: '今日热点：Claude Code编程能力引爆社区，AI故事引擎和鼓机项目获集体围观，痛点痒点爽点方法论精彩分享，Cursor for PPT产品机会浮现。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code太猛了',
                        content: '编程能力压倒性优势，自主调试自言自语解决问题，移动端适配一把过',
                        source: '银河星游等多位学员'
                    },
                    {
                        title: 'AI故事引擎项目获赞',
                        content: '银河星游作品获围观，Claude Code解决移动端任务栏适配，社区集体反馈优化',
                        source: '银河星游'
                    },
                    {
                        title: 'Cursor for PPT商机',
                        content: '刘小排老师发现PPT制作痛点，对话式高效创建修改PPT，市场存在巨大空白',
                        source: '刘小排'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Claude Code',
                        description: '最强AI编程工具',
                        usage: '自主调试能力强，思路清晰，体验丝滑，移动端适配一把过',
                        highlight: '压倒性编程优势',
                        isHot: true,
                        source: '多位学员实测'
                    },
                    {
                        type: 'tool',
                        name: 'Gemini 2.5 Pro',
                        description: '新版本模型',
                        usage: 'gemini-2.5-pro-preview-06-05，一次性修复Claude无法解决的bug',
                        highlight: '但会过度优化',
                        isNew: true,
                        source: '陈远清'
                    },
                    {
                        type: 'tool',
                        name: 'Windsurf Previews',
                        description: '精准定位工具',
                        usage: '定位页面元素比stagewise好太多，但与Next.js Server Actions有兼容问题',
                        highlight: '元素定位准确',
                        source: '交流2群学员'
                    },
                    {
                        type: 'tool',
                        name: 'Dia浏览器',
                        description: '学习辅助神器',
                        usage: '被誉为学习搭子、陪学私教，咸鱼售卖两周赚回Mac mini',
                        highlight: '变现成功案例',
                        isHot: true,
                        source: '不二'
                    },
                    {
                        type: 'tool',
                        name: 'Sizzy',
                        description: '多设备同步测试',
                        usage: 'https://sizzy.co 强大的多设备测试工具',
                        highlight: '同步测试利器',
                        source: '交流1群学员'
                    },
                    {
                        type: 'tool',
                        name: 'claude-code-router',
                        description: 'API路由项目',
                        usage: 'GitHub开源项目，通过第三方API降低Claude Code成本',
                        highlight: '成本优化方案',
                        isNew: true,
                        source: 'GitHub开源'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code获取策略',
                        content: '咸鱼120元账号+50元切换软件，或使用第三方API如麻雀，额度消耗快需注意',
                        source: '交流1群学员'
                    },
                    {
                        title: 'Cursor工作流优化',
                        content: '先读文件建todo.list再编码，用V0仿照网站复刻，控制对话不超5-10轮避免bug',
                        source: '交流1群学员'
                    },
                    {
                        title: '移动端调试陷阱',
                        content: 'F12调试与真机环境差异大，导致大量bug，需真机测试验证',
                        source: '银河星游'
                    },
                    {
                        title: '性能优化关键点',
                        content: '鼠标移动延迟卡顿因重绘太严重吃GPU，从requestAnimationFrame入手检查',
                        source: '宁王等学员'
                    },
                    {
                        title: 'TUN模式必开',
                        content: 'Claude Code打不开多因IP不纯或梯子未开TUN模式',
                        source: 'sally、Adam'
                    },
                    {
                        title: 'Dia账号变现',
                        content: '咸鱼售卖Dia账号，两周赚回Mac mini钱，将学习工具变现',
                        source: '不二'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'AI PPT巨大市场',
                        content: '刘小排老师发现Cursor for PPT机会，现有产品如Gamma体验远远不够',
                        source: '刘小排'
                    },
                    {
                        title: 'Claude Code引发热潮',
                        content: 'InfoQ发文"不是Cursor不够强，是Claude Code太猛了"，业界关注度高',
                        source: 'InfoQ'
                    },
                    {
                        title: '产品方法论传播',
                        content: '痛点痒点爽点分析：起盘选痛点，增长靠爽点，留存靠痒点',
                        source: '广州航海家大会'
                    },
                    {
                        title: '线下课补报开启',
                        content: '6月9日19:00开放，杭州6月21-22日，仅50名额',
                        source: '雪雪@生财'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'AI故事引擎',
                        content: 'https://www.aistoryengine.app - 移动端适配AI互动故事',
                        source: '银河星游'
                    },
                    {
                        title: '在线鼓机MVP',
                        content: 'https://drumgrid-mvp.vercel.app - 小白到上线的第一个项目',
                        source: '张小岩'
                    },
                    {
                        title: 'AI工具导航站',
                        content: 'https://www.aidevtoolshub.com - 课程工具汇总',
                        source: '交流2群学员'
                    },
                    {
                        title: 'Claude Code Router',
                        content: 'https://github.com/musistudio/claude-code-router - API成本优化',
                        source: 'GitHub'
                    },
                    {
                        title: 'Sizzy测试工具',
                        content: 'https://sizzy.co - 多设备同步测试神器',
                        source: '交流1群学员'
                    },
                    {
                        title: '暴躁老哥Prompt',
                        content: '要求AI用审视目光，觉得离谱就骂回来帮助清醒',
                        source: '大铭🌱'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code成本',
                        content: '咸鱼账号120元\\n切换软件50元\\n额度消耗很快\\n第三方API可降成本',
                        source: '社区实践'
                    },
                    {
                        title: 'Dia账号收益',
                        content: '咸鱼售卖\\n两周赚回Mac mini\\n学习工具变现成功',
                        source: '不二'
                    },
                    {
                        title: '线下课费用',
                        content: '杭州场\\n6月21-22日\\n仅50名额\\n费用需咨询',
                        source: '官方通知'
                    },
                    {
                        title: 'API方案对比',
                        content: '官方API贵\\n麻雀等第三方便宜\\n逆向API风险高',
                        source: '社区讨论'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Claude Code打不开怎么办？',
                        answer: '检查IP纯净度，必须开启梯子TUN模式，或使用咸鱼购买账号',
                        source: 'sally、Adam、cxm'
                    },
                    {
                        question: '如何避免Cursor写bug？',
                        answer: '控制对话不超5-10轮，每个窗口处理单一功能，定期重开新对话',
                        source: '交流2群学员'
                    },
                    {
                        question: '移动端适配为什么总出问题？',
                        answer: 'F12调试与真机差异大，必须真机测试，Claude Code在这方面表现更好',
                        source: '银河星游'
                    },
                    {
                        question: '网页卡顿如何优化？',
                        answer: '检查重绘问题，GPU占用，从requestAnimationFrame入手优化',
                        source: '宁王等学员'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code额度消耗',
                        content: '额度消耗非常快，需合理规划使用，考虑第三方API方案',
                        type: 'warning',
                        source: '多位学员反馈'
                    },
                    {
                        title: 'Gemini过度优化',
                        content: '会加大量英文注释，甚至全盘改崩代码，使用需谨慎',
                        type: 'info',
                        source: '陈远清等学员'
                    },
                    {
                        title: '咸鱼账号风险',
                        content: '购买账号存在封号风险，建议了解清楚再购买',
                        type: 'warning',
                        source: '社区提醒'
                    }
                ]
            }
        },
        summary: 'Claude Code编程能力获社区一致认可，AI故事引擎和鼓机项目展示学员成长，Cursor for PPT产品机会值得关注',
        highlights: ['🔥 Claude Code太猛', '🎮 AI故事引擎', '💡 Cursor for PPT', '💰 Dia账号变现']
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-06-09 详细内容已更新');
    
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
parse20250609();