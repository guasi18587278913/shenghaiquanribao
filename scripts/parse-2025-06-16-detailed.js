const fs = require('fs');
const path = require('path');

function parse20250616() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-06-16.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-06-16.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-06-16',
        dayOfWeek: '周日',
        title: 'AI日报 - 2025-06-16',
        description: '今日亮点：AI图表生成器和吉卜力风格生成器引关注，Vercel部署超时获多种解决方案，Reddit推广策略深度探讨，o3模型获赞超越GPT-4o。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'AI可编辑图表生成器',
                        content: 'Perry作品将文本描述自动生成可编辑图表，获"比竞品还顺手"好评',
                        source: 'Perry'
                    },
                    {
                        title: 'Vercel超时解决方案',
                        content: 'Koyeb中转+Cloudflare R2存储成功解决2分钟API调用，VideoComposer专门解决60秒超时',
                        source: '无极、刘小排'
                    },
                    {
                        title: 'Reddit推广完整策略',
                        content: '价值增量、账号权重、内容整合三要素，leonzone521分享SEO排名第二成功经验',
                        source: 'leonzone521'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'AI Draw图表生成器',
                        description: '文本转可编辑图表',
                        usage: 'https://ai-draw-woad.vercel.app 点击示例直接出图，架构师PPT制作利器',
                        highlight: 'MVP典范',
                        isHot: true,
                        source: 'Perry'
                    },
                    {
                        type: 'tool',
                        name: '吉卜力风格生成器',
                        description: '风格化图片生成',
                        usage: 'https://s.image123.pro 使用Koyeb+R2解决长耗时API问题',
                        highlight: '技术方案创新',
                        isNew: true,
                        source: '无极'
                    },
                    {
                        type: 'tool',
                        name: 'IP纯净度检测',
                        description: 'IP质量检测工具',
                        usage: 'ipquality.org 自研工具检测IP纯净度',
                        highlight: '网络安全必备',
                        source: '闫冬'
                    },
                    {
                        type: 'tool',
                        name: 'VideoComposer',
                        description: '视频拼接API',
                        usage: 'https://videocomposer.io 支持webhook和轮询，专解Vercel超时',
                        highlight: '60秒超时克星',
                        isHot: true,
                        source: '刘小排'
                    },
                    {
                        type: 'tool',
                        name: 'ClickVibe',
                        description: 'Stagewise替代品',
                        usage: 'Chrome扩展，无侵入式设计不破坏网站CSS',
                        highlight: '非侵入式',
                        source: 'liuxiaopai'
                    },
                    {
                        type: 'tool',
                        name: 'o3模型',
                        description: '分类讨论专家',
                        usage: '处理复杂技术问题时比GPT-4o更清晰准确，分类讨论能力强',
                        highlight: '超越GPT-4o',
                        isHot: true,
                        source: '斌斌-南京'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Vercel超时完整方案',
                        content: 'Koyeb做异步处理服务+Cloudflare R2存储结果，成功处理2分钟AI任务',
                        source: '无极'
                    },
                    {
                        title: 'Reddit推广三要素',
                        content: '价值增量确保工具有用，账号权重避免被删，内容整合挖掘版主置顶资源',
                        source: 'leonzone521'
                    },
                    {
                        title: 'Creem审核邮件模板',
                        content: 'George分享成功通过审核的邮件模板，详列整改项和证明材料',
                        source: 'George'
                    },
                    {
                        title: 'Supabase数据保护',
                        content: '产品ID在配置文件非数据库，users表数据需在特定项目信息查看',
                        source: '小明助教'
                    },
                    {
                        title: '国内服务器部署',
                        content: 'npm build网络问题用腾讯云开发者社区方案解决',
                        source: '社会社会'
                    },
                    {
                        title: '.env.local安全管理',
                        content: '加入.gitignore保证安全，Vercel环境变量管理一键复制无需上传',
                        source: 'muckie案例'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'o3模型崛起',
                        content: '分类讨论复杂问题能力超越GPT-4o，获社群认可',
                        source: '实测对比'
                    },
                    {
                        title: 'Reddit推广成功案例',
                        content: 'leonzone521通过"人无我有"策略将游戏工具站SEO做到第二',
                        source: 'leonzone521'
                    },
                    {
                        title: 'Stagewise侵入问题',
                        content: '强制覆盖Tailwind CSS且无法恢复，催生非侵入式替代品需求',
                        source: 'wxid_q7elckbk00lc22'
                    },
                    {
                        title: '直播时间调整',
                        content: '因筹备线下课，周四直播提前至周二6月17日晚20:00',
                        source: '小排老师'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Excalidraw开源项目',
                        content: 'https://github.com/excalidraw/excalidraw 图表生成参考',
                        source: '生财-故事'
                    },
                    {
                        title: 'ProcessOn竞品',
                        content: 'https://www.processon.com 流程图工具参考',
                        source: '生财-故事'
                    },
                    {
                        title: 'Logo生成工具',
                        content: 'logogengenius.com 快速生成产品Logo',
                        source: '生财-故事'
                    },
                    {
                        title: 'SEO/Google Ads教程',
                        content: 'https://www.youtube.com/@super-simple-marketing 台湾博主系统教学',
                        source: 'xiaobei1984'
                    },
                    {
                        title: 'liquid-glass开源库',
                        content: 'V0团队成员创建的SVG滤镜液体玻璃特效JS库',
                        source: 'shuding'
                    },
                    {
                        title: 'MVP学习案例',
                        content: 'https://drawingsalive.com 及footer下网站群',
                        source: 'wxid_8riqfa4drs6222'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Vercel免费版限制',
                        content: '10-60秒执行超时\\n需付费或用其他方案\\nKoyeb可作为替代',
                        source: '实践总结'
                    },
                    {
                        title: 'Creem审核成本',
                        content: '审核卡住需邮件沟通\\n准备材料证明合规\\nGeorge模板可参考',
                        source: 'George经验'
                    },
                    {
                        title: 'Cloudflare R2定价',
                        content: '存储成本低\\n配合Koyeb使用\\n解决长耗时API',
                        source: '无极方案'
                    },
                    {
                        title: 'VideoComposer服务',
                        content: '专门解决超时问题\\n支持webhook轮询\\n小排老师自研',
                        source: '刘小排'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Vercel免费版如何处理2分钟AI任务？',
                        answer: '使用Koyeb做中转异步处理，Cloudflare R2存储结果，或用VideoComposer API',
                        source: '无极、刘小排'
                    },
                    {
                        question: 'Reddit发帖被删怎么办？',
                        answer: '养号提高权重，确保价值增量，整合版主置顶资源再推广',
                        source: 'leonzone521'
                    },
                    {
                        question: 'Google登录用客户端还是服务端密钥？',
                        answer: '仅用于登录用客户端密钥即可，o3模型能给出清晰分类讨论',
                        source: '斌斌-南京'
                    },
                    {
                        question: 'Stagewise破坏CSS怎么办？',
                        answer: '使用非侵入式的ClickVibe替代，不会强制覆盖网站样式',
                        source: 'liuxiaopai'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'Stagewise侵入风险',
                        content: '会强制覆盖Tailwind CSS且无法恢复，建议用ClickVibe替代',
                        type: 'warning',
                        source: 'wxid_q7elckbk00lc22'
                    },
                    {
                        title: '.env.local安全',
                        content: '必须加入.gitignore，避免API密钥泄露到代码仓库',
                        type: 'warning',
                        source: 'muckie案例'
                    },
                    {
                        title: 'Reddit新号风险',
                        content: '新账号直接发外链容易被系统自动删除，需先养号',
                        type: 'info',
                        source: 'leonzone521'
                    }
                ]
            }
        },
        summary: 'AI图表生成器等MVP项目获赞，Vercel超时问题获多种解决方案，Reddit推广策略深度分享，o3模型表现超越GPT-4o',
        highlights: ['📊 AI图表生成器', '⚡ Vercel超时方案', '🚀 Reddit推广策略', '🤖 o3超越GPT-4o']
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-06-16 详细内容已更新');
    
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
parse20250616();