const fs = require('fs');
const path = require('path');

function parse20250711() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-11(-7.13).md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-11.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const jsonData = {
        date: '2025-07-11',
        dayOfWeek: '周四',
        title: 'AI日报 - 2025-07-11',
        description: 'WildCard疑似跑路用户资金受险，Claude Code Max一把梭体验碾压Pro版，林悦己9天跑通项目盈利',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: '支付渠道巨震：主流虚拟卡服务 WildCard (野卡) 疑似跑路，用户资金受险',
                        content: '广受AI开发者和出海用户依赖的虚拟信用卡服务WildCard（俗称"野卡"）于7月12日起无法访问，网站关停，客服失联。大量用户反馈余额无法查询、卡片信息遗忘导致无法使用，开卡费和余额面临损失风险。大量用户损失金额从几十到上百美元不等，开卡费约15美元。自救方案：将剩余额度充值到openrouter.ai、fal等平台',
                        source: '支付危机'
                    },
                    {
                        title: 'Claude Code Max vs Pro：从"实习生"到"项目负责人"的代际体验差',
                        content: '社群成员深入对比了Claude Code Pro（$20/月）和Max（$100/月）版本。Pro版被评价为"实习生"，需要频繁指令和修正，做事缺乏闭环。而Max版则被誉为"项目负责人"，能够"一把梭"完成从方案设计、资料查询、编码、部署到测试的全流程，极大提升了开发效率，体现了模型能力带来的巨大体验差异',
                        source: '工具对比'
                    },
                    {
                        title: '林悦己出海实战分享：9天跑通项目盈利，经验录播引热议',
                        content: '社群成员林悦己分享了其出海项目的实战经验，其"第二个项目9天出单"的快速盈利能力引起广泛关注。第一个项目116天出单，第二个项目9天出单。分享会录播及文字稿在社群内迅速传播，内容涵盖项目选择、快速验证和盈利策略，为独立开发者提供了极具参考价值的案例',
                        source: '成功案例'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Flux · Kontext Komposer',
                        description: '基于Kontext驱动的图像编辑工具',
                        usage: '无需编写提示词即可轻松转换图像，支持更换场景风格、人像重新布光、植入式广告制作和电影海报生成',
                        highlight: '无需提示词',
                        isNew: true,
                        source: '新功能发布'
                    },
                    {
                        type: 'tool',
                        name: 'Kimi K2 模型',
                        description: '月之暗面新一代大模型',
                        usage: '作为国产大模型的头部产品，新版本K2模型发布值得行业关注',
                        highlight: '国产新模型',
                        isNew: true,
                        source: '模型更新'
                    },
                    {
                        type: 'tool',
                        name: 'Claude Code Max',
                        description: '基于Opus模型的高级版本',
                        usage: '$100/月，能实现"一把梭"开发，从方案设计到部署测试全流程自动化',
                        highlight: '项目负责人级',
                        isHot: true,
                        source: '高端版本'
                    },
                    {
                        type: 'tool',
                        name: 'ClickVibe.dev',
                        description: '浏览器插件精准复制页面元素',
                        usage: '精确复制特定页面元素的代码，提供给AI能显著提升理解和修复问题的准确性',
                        highlight: '前端优化',
                        source: '效率工具'
                    },
                    {
                        type: 'tool',
                        name: 'WildCard',
                        description: '虚拟信用卡服务（已跑路）',
                        usage: '7月12日起无法访问，大量用户资金受困，开卡费约15美元',
                        highlight: '已跑路',
                        source: '风险警示'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: '林悦己9天出单经验',
                        content: '第一个项目116天出单，第二个项目9天出单。关键在于快速验证和盈利策略，项目选择至关重要。"这执行力逆天"成为社群共识',
                        source: '快速盈利'
                    },
                    {
                        title: 'WildCard余额自救方案',
                        content: '将剩余额度充值到openrouter.ai、fal等平台。"我刚把剩余的20刀买了，充值了openrouter.ai的credit"。虚拟卡就是这样，随时都可能倒闭',
                        source: '资金挽救'
                    },
                    {
                        title: 'Claude Code Pro vs Max实战对比',
                        content: 'Pro版像实习生，说一点改一点，从来没有一把梭过，做事无闭环。Max版像项目负责人，不用给文档地址示例代码就能完成全流程。虽然价格差5倍，但效率提升物有所值',
                        source: '工具选择'
                    },
                    {
                        title: 'Gemini CLI代理配置',
                        content: 'Gemini CLI会直连Google服务器，绕过常规代理。解决方案：开启代理工具的TUN模式或全局模式，或在命令行中为CLI单独配置网络代理。B站教程：BV1LL3LzmE36',
                        source: '技术配置'
                    },
                    {
                        title: 'Vercel自动部署问题',
                        content: '绑定Github后推送代码无法自动部署，原因是权限问题。解决：在Vercel后台手动Redeploy，检查Github账号授权，避免隐藏git配置文件冲突',
                        source: '部署技巧'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'WildCard跑路事件震动出海圈',
                        content: '主流虚拟卡服务商突然关停，暴露出海支付渠道的脆弱性。X上早有内部消息称公司被谈话',
                        source: '行业风险'
                    },
                    {
                        title: 'Claude Code分级定价策略显效',
                        content: 'Pro版$20/月与Max版$100/月形成鲜明对比，5倍价差带来的体验差异验证了高端市场需求',
                        source: '定价策略'
                    },
                    {
                        title: '国产大模型Kimi K2发布',
                        content: '月之暗面发布新一代大模型K2，作为国产大模型头部产品，其进展值得关注',
                        source: '技术进展'
                    },
                    {
                        title: '独立开发者快速盈利成趋势',
                        content: '林悦己9天出单案例激励社群，快速验证、快速盈利成为新的开发理念',
                        source: '开发趋势'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: '林悦己分享会录播',
                        content: '7月10日直播录播，涵盖项目选择、快速验证和盈利策略的完整内容',
                        source: '经验分享'
                    },
                    {
                        title: 'Gemini CLI配置教程',
                        content: 'B站视频BV1LL3LzmE36，详解CLI代理配置问题',
                        source: '技术教程'
                    },
                    {
                        title: 'ClickVibe.dev浏览器插件',
                        content: '精确复制页面元素代码，提升AI优化前端代码效果',
                        source: '开发工具'
                    },
                    {
                        title: 'openrouter.ai',
                        content: 'WildCard余额转移推荐平台，可消费剩余额度',
                        source: '替代平台'
                    },
                    {
                        title: 'fal平台',
                        content: '另一个WildCard余额消费平台，支持充值使用',
                        source: '备用平台'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code版本对比',
                        content: 'Pro版：$20/月（实习生级）\\nMax版：$100/月（项目负责人级）\\n5倍价差带来质的飞跃',
                        source: '订阅定价'
                    },
                    {
                        title: 'WildCard损失统计',
                        content: '开卡费：约$15\\n用户损失：几十到上百美元不等\\n7月12日集中爆发',
                        source: '资金损失'
                    },
                    {
                        title: '林悦己项目数据',
                        content: '第一个项目：116天出单\\n第二个项目：9天出单\\n执行力获社群认可',
                        source: '盈利周期'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'WildCard余额怎么办？',
                        answer: '赶紧转移！充值到openrouter.ai或fal等平台。"我刚把剩余的20刀买了，充值了openrouter.ai的credit"。虚拟卡随时可能倒闭，尽快消费',
                        source: '紧急处理'
                    },
                    {
                        question: 'Claude Code Pro和Max差别大吗？',
                        answer: '差别巨大！Pro像实习生，需要频繁指令，做事无闭环。Max像项目负责人，一把梭完成全流程。虽然贵5倍但物有所值',
                        source: '工具选择'
                    },
                    {
                        question: 'Gemini CLI登录卡死怎么办？',
                        answer: 'CLI会直连Google绕过代理。解决：开启TUN模式或全局代理，或为CLI单独配置代理。B站教程BV1LL3LzmE36',
                        source: '技术问题'
                    },
                    {
                        question: '如何快速出单盈利？',
                        answer: '参考林悦己经验：第二个项目9天出单。关键是项目选择、快速验证和盈利策略。执行力是核心',
                        source: '盈利策略'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'WildCard跑路事件警示',
                        content: '主流虚拟卡服务商突然关停，大量用户资金被困。虚拟卡服务随时可能倒闭，不要存放大额资金，及时消费余额',
                        type: 'warning',
                        source: '支付风险'
                    },
                    {
                        title: '出海支付渠道脆弱性',
                        content: 'X上早有内部消息称WildCard公司被谈话。出海支付渠道稳定性堪忧，建议准备多个备用方案',
                        type: 'warning',
                        source: '渠道风险'
                    },
                    {
                        title: 'AI工具成本控制',
                        content: 'Claude Code Max虽好但月费$100，是Pro版5倍。根据实际需求选择，避免过度消费',
                        type: 'info',
                        source: '成本提醒'
                    }
                ]
            }
        },
        summary: '7月11日社群精华：WildCard疑似跑路引发支付渠道信任危机，Claude Code Max版一把梭体验碾压Pro版，林悦己9天出单经验激励独立开发者',
        highlights: [
            '💸 WildCard跑路',
            '🚀 Max版一把梭',
            '💰 9天快速出单',
            '⚠️ 支付渠道危机'
        ]
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-07-11 详细内容已更新');
    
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
parse20250711();