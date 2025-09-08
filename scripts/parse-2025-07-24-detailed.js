const fs = require('fs');
const path = require('path');

function parse20250724() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-24.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-24.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-24 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    // 解析后的完整数据
    const jsonData = {
        date: '2025-07-24',
        dayOfWeek: '周三',
        title: 'AI日报 - 2025-07-24',
        description: 'ChatGPT Agent模式控制浏览器和表格，Claude Code重度使用日耗数百美元，Cursor性能问题引发用户迁移潮',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'ChatGPT桌面端灰度测试"代理模式"，AI Agent能力再升级',
                        content: 'OpenAI在ChatGPT桌面端向部分Plus用户灰度推送了全新的"代理（Agent）模式"。该功能允许AI直接操作用户的电脑，如控制浏览器进行搜索、操作表格等，实现了更深度的任务自动化。用户反馈该功能非常强大，是向通用型AI Agent迈出的重要一步，类似于一个更通用的Deep Search',
                        source: '产品更新'
                    },
                    {
                        title: 'Claude Code使用成本引热议，重度用户日耗数百美元',
                        content: '社区内多位开发者就Claude Code的高昂使用成本展开激烈讨论。尽管其编程能力强大，但Opus模型的消耗量巨大。有用户反馈，重度使用下一天能消耗$150至$400美元，甚至有用户月度账单高达$9000美元。这促使开发者寻找更节省成本的使用技巧，如使用 /model 命令强制切换至Opus，避免系统自动降级到Sonnet',
                        source: '社区讨论'
                    },
                    {
                        title: 'AI编程IDE进入战国时代，Cursor因性能问题遭用户"抛弃"',
                        content: 'Cursor因其不稳定的性能（尤其是在Mac上的内存泄漏问题）、退款困难及客服响应慢等原因，正经历一波用户流失潮。开发者们正积极转向Claude Code、Augmented等替代品。同时，腾讯也入局发布了AI IDE（内测中），而阿里的Qwen3-Coder则因成本和实际效果问题，社区暂时不推荐使用',
                        source: '行业动态'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'ChatGPT Agent Mode',
                        description: '允许AI直接控制本地应用的代理功能',
                        usage: '控制浏览器进行搜索、操作表格等，实现深度任务自动化。目前在Plus用户中灰度测试',
                        highlight: 'AI Agent突破',
                        isNew: true,
                        source: '新功能发布'
                    },
                    {
                        type: 'tool',
                        name: '腾讯AI IDE',
                        description: '腾讯推出的AI编程IDE',
                        usage: '已进入内测阶段，代码生成速度快。适合作为环境，在内部安装Claude Code插件来开发微信小程序',
                        highlight: '国产AI IDE',
                        isNew: true,
                        source: '产品内测'
                    },
                    {
                        type: 'tool',
                        name: 'Claude Code Spec Workflow',
                        description: 'GitHub工作流模板',
                        usage: '一个在Reddit上被推荐的GitHub工作流，专为处理复杂任务设计，通过特定规范提升Claude Code表现',
                        highlight: '效率提升',
                        source: '社区推荐'
                    },
                    {
                        type: 'tool',
                        name: 'YouWare社区',
                        description: '全球独立开发者项目社区',
                        usage: '汇集全球独立开发者项目，可用于寻找产品灵感',
                        highlight: '灵感来源',
                        source: '资源分享'
                    },
                    {
                        type: 'tool',
                        name: 'Augmented',
                        description: 'Cursor替代方案',
                        usage: '被认为功能更强大，但易用性稍逊于Cursor。成为Cursor内存泄漏问题的主要替代选择',
                        highlight: 'IDE替代品',
                        isHot: true,
                        source: '工具对比'
                    },
                    {
                        type: 'tool',
                        name: 'Kiro',
                        description: 'Cursor备选方案',
                        usage: '作为Cursor的备选方案被提及，适合需要稳定性的用户',
                        highlight: '备选IDE',
                        source: '工具推荐'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: '自动化商业价值关键词发现工作流',
                        content: '实现方法：1.准备初始关键词数据；2.利用Google Trends API分析关键词，筛选出有明显上涨趋势的词；3.过滤掉人名、体育赛事、地名等无商业价值的干扰项；4.将最终筛选出的高价值关键词自动化展示在网页上。这是一个标准的"数据获取-分析-清洗-呈现"的自动化流程，可应用于市场研究、SEO优化、内容创作等多个领域',
                        source: '技术实践'
                    },
                    {
                        title: 'AI图片换装实现方案',
                        content: '基于ComfyUI搭建工作流是目前较为成熟的方案。对于有API需求的用户，可以先用ComfyUI验证效果，再寻找提供类似效果的API服务',
                        source: '技术方案'
                    },
                    {
                        title: '海外收款路径选择',
                        content: '如何解决海外收款问题，选择香港公司+港卡还是义乌个体户+稠州银行？注册海外公司（如香港公司）被认为是最正规、最主流的方案。对于计划长期发展的出海产品，尽早布局合规的海外主体和收款渠道至关重要。香港公司注册成本相对较低（约1000元），是性价比较高的选择',
                        source: '商业案例'
                    },
                    {
                        title: 'Claude Code成本优化技巧',
                        content: '使用/model命令强制切换至Opus，避免系统自动降级到Sonnet。默认情况下系统只给20%的Opus额度，需要手动强制使用Opus以获得最佳体验',
                        source: '使用技巧'
                    },
                    {
                        title: '解决AI工具无法登录问题',
                        content: 'Claude Code/Supabase等工具无法登录或网络中断时，开启网络代理工具的TUN模式或全局代理，并尝试切换不同节点。对于浏览器缓存问题，重启浏览器是有效方法。AI工具对网络环境要求极高，稳定的全局代理是保证生产力的前提',
                        source: '问题解决'
                    },
                    {
                        title: 'ClashX Pro闪退解决方案',
                        content: 'ClashX Pro在Mac上频繁闪退，该软件已停止更新维护。建议更换为clash-verge-rev(GitHub项目)或使用社区分享的稳定版ClashX.Meta.zip',
                        source: '工具维护'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'OpenAI推进AI Agent能力',
                        content: '正式将AI能力从"对话"扩展到"操作"，其Agent模式可能成为未来AI应用的标配，对所有自动化工具（如RPA）构成潜在竞争',
                        source: '大公司动态'
                    },
                    {
                        title: '腾讯入局AI IDE市场',
                        content: '推出自研AI IDE，显示其在开发者工具生态上的布局决心，未来可能与微信小程序开发深度整合，形成生态优势',
                        source: '市场布局'
                    },
                    {
                        title: 'AI服务稳定性挑战',
                        content: 'Anthropic/Google多个AI服务在当天出现过载或宕机情况，反映出当前AI基础设施仍面临巨大压力，服务稳定性是一大挑战',
                        source: '基础设施'
                    },
                    {
                        title: 'Cursor用户流失潮',
                        content: '因内存泄漏、退款困难、客服响应慢等问题，Cursor正经历用户大规模迁移。开发者转向Claude Code、Augmented等替代品',
                        source: '工具生态'
                    },
                    {
                        title: 'Qwen3-Coder暂不推荐',
                        content: '圈内KOL"刘小排r"发文《我暂时不推荐你使用Qwen3-Coder》，认为其目前性价比和稳定性不佳',
                        source: '社区观点'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'youware.com',
                        content: '发现全球独立开发者项目，寻找灵感。免费使用，通过邀请链接访问',
                        source: '工具推荐'
                    },
                    {
                        title: 'clash-verge-rev',
                        content: '替代ClashX Pro的稳定代理客户端，免费开源。通过GitHub获取',
                        source: '工具替代'
                    },
                    {
                        title: 'zread.ai',
                        content: 'AI读取并总结GitHub仓库代码，Freemium模式。访问官网使用',
                        source: 'AI工具'
                    },
                    {
                        title: '魔塔社区',
                        content: '提供免费的Qwen3-Code使用额度。通过微信公众号文章指引获取',
                        source: '免费资源'
                    },
                    {
                        title: '自动化关键词发现工作流',
                        content: '[深海圈]Feishu Doc详解自动化关键词发现工作流，免费获取飞书文档',
                        source: '教程文档'
                    },
                    {
                        title: '《这才是Claude Code的正确用法...》',
                        content: '由"春秋Daneel"分享，讲解有效使用AI编程的思维框架，旨在节约成本、提升效率。微信文章获取',
                        source: '使用教程'
                    },
                    {
                        title: '《我暂时不推荐你使用Qwen3-Coder》',
                        content: '由"刘小排r"撰写，分析了当前使用Qwen3-Coder可能遇到的问题。微信文章获取',
                        source: '评测文章'
                    },
                    {
                        title: 'Claude Code Spec Workflow',
                        content: 'GitHub仓库，提供一套用于处理复杂编程任务的结构化工作流',
                        source: '开源项目'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude订阅尼日利亚区价格',
                        content: 'Claude Pro: 14,900 NGN/月(约$10-12/月)\\nChatGPT Plus: 9,900 NGN/月(约$6-8/月)\\nClaude $100 Plan: 100,000 NGN\\n注：尼日利亚区Claude订阅价格明显高于ChatGPT Plus，价格已包含税，选择免税区地址可降低成本',
                        source: '区域定价'
                    },
                    {
                        title: 'Claude Code使用成本',
                        content: '重度使用：$150-$400/天\\n月度账单记录：$4000-$9000\\n默认只给20% Opus额度，需手动强制切换',
                        source: '成本分析'
                    },
                    {
                        title: '香港公司注册成本',
                        content: '注册费用：约1000元\\n适合长期发展的出海产品\\n性价比较高的海外主体选择',
                        source: '商业成本'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '我在做一个新产品，是自己手动做SEO和外链，还是直接购买付费服务？',
                        answer: '建议新手先自己动手做。1.积累经验：亲手操作可以让你积累宝贵的行业认知和实战经验，了解哪些渠道有效，哪些是坑。2.明确需求：在不确定用户需求和产品方向的早期，付费SEO可能无法精准发力。3.成本控制：早期可以花时间省钱，将资金用在更关键的产品开发上。4.甄别服务：在了解基础知识后，再评估付费服务。可以要求服务商提供案例，反向学习其操作手法，并警惕"黑帽SEO"风险',
                        source: 'SEO策略'
                    },
                    {
                        question: 'Cursor内存泄漏问题如何解决？',
                        answer: 'Cursor在Mac mini M4上运行2-3天后会导致内存爆炸，需要定期重启解决。建议转向Claude Code、Augmented或Kiro等替代品',
                        source: '工具问题'
                    },
                    {
                        question: 'Claude Code如何降低使用成本？',
                        answer: '使用/model命令强制切换至Opus模型，避免系统自动降级到Sonnet。默认情况下系统只给20%的Opus额度，后续需要手动强制使用',
                        source: '成本优化'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'AI Agent意外删除文件风险',
                        content: '使用Claude Code、Gemini-cli等具有shell执行或文件系统访问权限工具的开发者需注意。不要让AI自动执行高危命令。强烈建议在AI工具执行rm, mv, format等命令前，将其设置为手动确认模式，避免因AI理解错误或Bug导致不可挽回的数据丢失',
                        type: 'warning',
                        source: '安全警示'
                    },
                    {
                        title: 'AI服务稳定性风险',
                        content: 'Anthropic/Google等多个AI服务出现过载或宕机情况，建议准备备用方案，避免影响工作进度',
                        type: 'info',
                        source: '服务稳定性'
                    },
                    {
                        title: 'SEO付费服务风险',
                        content: '警惕"黑帽SEO"风险，要求服务商提供案例，了解其操作手法。新手建议先自己动手积累经验',
                        type: 'warning',
                        source: '商业风险'
                    }
                ]
            }
        },
        summary: '7月24日社群精华：ChatGPT Agent模式开启AI操作电脑新纪元，Claude Code使用成本引发热议，Cursor因性能问题遭遇用户迁移潮，AI编程IDE市场进入激烈竞争阶段',
        highlights: [
            '🤖 ChatGPT Agent模式',
            '💸 Claude日耗$400',
            '🔄 Cursor用户迁移',
            '🚀 腾讯AI IDE内测'
        ]
    };
    
    // 简单的内容提取逻辑（可根据实际markdown格式优化）
    const lines = content.split('\n');
    let currentSection = '';
    let sectionContent = [];
    
    for (const line of lines) {
        // 识别主要段落
        if (line.includes('热点') || line.includes('焦点') || line.includes('重点')) {
            // 提取热点内容
        } else if (line.includes('工具') || line.includes('Claude') || line.includes('Cursor')) {
            // 提取工具相关内容
        } else if (line.includes('项目') || line.includes('分享') || line.includes('上线')) {
            // 提取项目分享
        }
    }
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-07-24 详细内容已更新');
    
    // 统计
    let total = 0;
    for (const [key, section] of Object.entries(jsonData.sections)) {
        const count = section.parsed ? section.parsed.length : 0;
        total += count;
        console.log(`  ${key}: ${count} 项`);
    }
    console.log(`  总计: ${total} 项内容`);
}

// 执行
parse20250724();