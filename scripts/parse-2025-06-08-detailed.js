const fs = require('fs');
const path = require('path');

function parse20250608() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-06-08.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-06-08.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-06-08',
        dayOfWeek: '周六',
        title: 'AI日报 - 2025-06-08',
        description: '今日重磅：Perplexity Pro年度会员免费领取，腾讯元宝低配学习助手发布，Postman调试API案例精彩，社区集体举报盗版课程。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Perplexity Pro免费领取',
                        content: '年度会员兑换码分享，需美国节点，多人成功领取，日常查询精准无废话',
                        source: '交流1群学员'
                    },
                    {
                        title: '小语种学习网站商机',
                        content: '日语/韩语学习网站单价49元，销量7000+，附带几百元口语小程序',
                        source: '交流2群学员'
                    },
                    {
                        title: '盗版课程集体举报',
                        content: '发现闲鱼淘宝多个盗版链接，社区迅速行动举报，体现强烈正版意识',
                        source: '雪雪@生财、droidHZ-成都'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Perplexity Pro',
                        description: '年度会员免费兑换',
                        usage: '使用兑换码PPLXLIUMBLHOTVAJ2QI，需美国节点，电脑操作成功率高',
                        highlight: '答案精准无废话',
                        isHot: true,
                        source: '王珣等多位学员'
                    },
                    {
                        type: 'tool',
                        name: '腾讯元宝',
                        description: '低配版学习助手',
                        usage: '可在浏览器任何可选中文本处调用，无Mac或Dia的替代方案',
                        highlight: '方便但智能度有限',
                        isNew: true,
                        source: '许则'
                    },
                    {
                        type: 'tool',
                        name: '山寨版TailwindUI',
                        description: '免费模板网站',
                        usage: 'https://tailwindui.starxg.com 可免费复制代码',
                        highlight: '高性价比资源',
                        source: '交流1群学员'
                    },
                    {
                        type: 'tool',
                        name: 'React Bits',
                        description: '开源React组件库',
                        usage: '高质量动画和交互组件，课程7.9章节推荐',
                        highlight: '小排老师常用',
                        source: '星吟'
                    },
                    {
                        type: 'tool',
                        name: 'Pippit by Capcut',
                        description: 'AI产品宣传视频生成',
                        usage: '输入网址和基本信息，自动生成产品宣传视频',
                        highlight: '降低宣传成本',
                        isNew: true,
                        source: '交流2群学员'
                    },
                    {
                        type: 'tool',
                        name: 'Postman',
                        description: 'API调试工具',
                        usage: '独立调试API获取正确数据结构，指导Cursor修改代码',
                        highlight: '专业工具协同AI',
                        source: '交流2群程序员'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Postman调试API案例',
                        content: 'Replicate API返回文件流而非URL，用Postman获取正确结构后指导Cursor修改',
                        source: '交流2群程序员'
                    },
                    {
                        title: 'Cursor计费逻辑详解',
                        content: '免费模型不消耗积分，Claude 4消耗0.5积分/次，官网Usage页面查看消耗',
                        source: '一夕、宁王'
                    },
                    {
                        title: '复刻网站的反思',
                        content: '花两天复刻chatpdf.com陷入细节兔子洞，应权衡完美复刻vs学习内功',
                        source: '交流2群学员'
                    },
                    {
                        title: '从看榜到动手的转变',
                        content: '套用优秀CSS模板能做出漂亮UI，看榜打破"这样也能赚钱"的心理限制',
                        source: '交流2群学员'
                    },
                    {
                        title: 'Google Cloud绑卡技巧',
                        content: '用招商银行全币种VISA卡，地区选美国，账单地址也选美国',
                        source: 'GavinHawk-成都、不晚'
                    },
                    {
                        title: 'Creem.io接入策略',
                        content: '支持个人接入，可选先做免费版有流量再加支付，或一开始就做好',
                        source: '小排老师'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: '小语种学习市场',
                        content: '日韩语学习网站49元销量7000+，配套口语小程序几百元，市场潜力大',
                        source: '交流2群学员'
                    },
                    {
                        title: '盗版课程泛滥',
                        content: '闲鱼淘宝出现多个盗版链接，价格从低价到高价都有',
                        source: '社区发现'
                    },
                    {
                        title: 'AI视频生成趋势',
                        content: 'Pippit等工具降低宣传视频制作成本，但数字人口型对不上需优化',
                        source: '交流2群分析'
                    },
                    {
                        title: '航海手册访问问题',
                        content: '官方链接失效，备用链接解决燃眉之急，已反馈助教处理',
                        source: '许则、小明助教'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Perplexity Pro兑换',
                        content: '兑换码：PPLXLIUMBLHOTVAJ2QI\n链接：https://www.perplexity.ai/join/p/redeem',
                        source: '交流1群学员'
                    },
                    {
                        title: '山寨TailwindUI',
                        content: 'https://tailwindui.starxg.com/plus/ui-blocks/marketing/page-examples/landing-pages',
                        source: '交流1群学员'
                    },
                    {
                        title: 'React Bits组件库',
                        content: 'https://github.com/DavidHDev/react-bits',
                        source: '星吟'
                    },
                    {
                        title: 'Pippit视频生成',
                        content: 'https://pippit.capcut.com/home',
                        source: '交流2群学员'
                    },
                    {
                        title: '航海手册备用链接',
                        content: 'https://scys.com/view/docx/TPt3dhdjBoBwWvxJB1Qcybl5nQe',
                        source: '许则'
                    },
                    {
                        title: '盗版监控服务构想',
                        content: '学员提出建立盗版监控服务的商业想法',
                        source: '社区讨论'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Perplexity Pro',
                        content: '年度会员免费领取\n原价较高\n兑换码限时有效',
                        source: '社区福利'
                    },
                    {
                        title: 'Cursor积分消耗',
                        content: '免费模型：0积分\nClaude 4：0.5积分/次\n建议遇难题再用强力模型',
                        source: '宁王'
                    },
                    {
                        title: '小语种学习定价',
                        content: '网站：49元\n销量：7000+\n口语小程序：几百元',
                        source: '市场案例'
                    },
                    {
                        title: '盗版课程价格',
                        content: '低价到高价都有\n正版价值被严重低估\n社区集体抵制',
                        source: '盗版调查'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Cursor thinking模式收费吗？',
                        answer: '有免费模型不收费，强力模型消耗积分，可在Usage页面查看',
                        source: '新世界、一夕'
                    },
                    {
                        question: '如何查看AI对代码的修改？',
                        answer: '要求Cursor只分析不修改，结合ChatGPT建议自己判断，最终要看懂代码',
                        source: '周彦君 Heidi'
                    },
                    {
                        question: 'Replicate API返回文件流怎么办？',
                        answer: '用Postman独立调试获取正确数据结构，告知Cursor正确格式',
                        source: '交流2群程序员'
                    },
                    {
                        question: '是否继续死磕完美复刻？',
                        answer: '权衡投入产出比，可能需要先学习内功知识，避免陷入细节兔子洞',
                        source: '交流2群学员'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '版权保护意识',
                        content: '发现盗版立即举报，保护知识产权，维护社区利益',
                        type: 'warning',
                        source: '社区共识'
                    },
                    {
                        title: 'API速率限制',
                        content: 'Claude-4遇到Rate limit exceeded，需查看平台限制或邮件申诉',
                        type: 'info',
                        source: 'corsor'
                    },
                    {
                        title: '兑换码时效性',
                        content: 'Perplexity Pro兑换码可能限时，建议尽快使用',
                        type: 'info',
                        source: '社区提醒'
                    }
                ]
            }
        },
        summary: 'Perplexity Pro免费福利引爆社区，Postman协同AI调试案例精彩，盗版课程遭集体抵制',
        highlights: ['🎁 Perplexity Pro免费', '🔧 Postman调试API', '💰 小语种学习商机', '⚖️ 版权保护行动']
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-06-08 详细内容已更新');
    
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
parse20250608();