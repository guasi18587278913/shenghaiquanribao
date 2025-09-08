const fs = require('fs');
const path = require('path');

function parse20250714() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-14.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-14.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-14 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    // 基础结构，实际内容需要从markdown解析
    const jsonData = {
        date: '2025-07-14',
        dayOfWeek: '周日',
        title: 'AI日报 - 2025-07-14',
        description: 'Claude Code原生支持Windows引发生态剧变，新站SEO困境付费投流成必选，海外支付虚拟卡服务商风险暴露',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code 生态剧变：原生支持Windows，Kimi K2成主流平替方案',
                        content: 'Anthropic官方发布原生支持Windows的Claude Code，引发开发者热议。由于官方Claude封号风险加剧及Anyrouter等中转服务宕机，大量开发者转向使用Kimi K2模型作为CC的后端。Kimi K2平替原版CC程度超85%，Tier 1用户K2的TPM临时加倍。使用K2一天成本约¥20元，与部分代理Claude Code价格相当。新镜像站aicodemirror.com注册送6k积分',
                        source: '工具生态'
                    },
                    {
                        title: '新网站流量增长困境：SEO投入巨大，付费投流成必选项',
                        content: '多位新站长反馈建站后无流量，引发关于网站冷启动的深度讨论。纯靠SEO获取流量的时代已过去，新站想短期成功极其困难。新站获得稳定SEO流量至少需要3个月，要与竞品竞争，新词站点可能需要1000+外链，意味着需提交约8000条外链（通过率20-30%）。ghibliai.ai案例显示，投放¥5000元的广告流量才将ROI转正',
                        source: 'SEO困境'
                    },
                    {
                        title: '海外支付工具风险暴露：虚拟卡服务商接连出现问题',
                        content: '社群内集中反馈多家虚拟卡服务商出现问题。Paygo紫卡被指激活后易触发风控且无售后；Wildcard（野卡）出现无法登录和提现困难，用户余额面临风险。Wildcard官网恢复访问但仍无法提现，建议用户等待48小时后尝试消费。办理汇丰新加坡VISA卡门槛为国内汇丰存款¥50万。代办美国公司成本约¥2000元（首年），后续年审申报约¥4000+',
                        source: '支付风险'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Claude Code for Windows',
                        description: '官方原生支持Windows系统',
                        usage: '通过npm install -g @anthropic-ai/claude-code进行全局安装，无需再依赖虚拟机或WSL',
                        highlight: 'Windows原生',
                        isNew: true,
                        source: '官方发布'
                    },
                    {
                        type: 'tool',
                        name: 'aicodemirror.com',
                        description: 'Anyrouter的替代品',
                        usage: '注册即送6k积分体验额度，安装命令简单，对新手友好',
                        highlight: '免费额度',
                        isHot: true,
                        source: '替代方案'
                    },
                    {
                        type: 'tool',
                        name: 'code.wenwen-ai.com',
                        description: '另一个Anyrouter替代品',
                        usage: 'Anyrouter服务中断期间的备用选择，安装操作对新手友好',
                        highlight: '备用服务',
                        source: '备选方案'
                    },
                    {
                        type: 'tool',
                        name: '豆包PC版语音输入法',
                        description: '提高AI对话交互效率',
                        usage: '安装豆包电脑版，在浏览器设置中找到"打开语音输入"快捷键（默认option+f）',
                        highlight: '语音交互',
                        source: '效率工具'
                    },
                    {
                        type: 'tool',
                        name: 'Kimi K2',
                        description: 'Claude Code平替方案',
                        usage: '平替原版CC超85%，一天成本约¥20元，Tier 1用户TPM临时加倍',
                        highlight: '高性价比',
                        isHot: true,
                        source: '平替模型'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor向VS Code + Claude Code大迁移',
                        content: '随着Claude Code对VS Code的原生支持，开发者发现直接在VS Code中集成CC+K2/Gemini等模型的组合，比使用相对封闭的Cursor环境更灵活、成本更可控。主流技术栈为VSCode + Claude Code (Kimi K2驱动)',
                        source: '工具迁移'
                    },
                    {
                        title: 'SEO新站起量策略',
                        content: '新站获得稳定SEO流量至少需要3个月。要与竞品竞争，新词站点需要1000+外链，意味着需提交约8000条外链（通过率20-30%）。建议集中精力做好产品，运营1-3个站点即可',
                        source: 'SEO策略'
                    },
                    {
                        title: '付费投流转正案例',
                        content: 'ghibliai.ai投放¥5000元广告流量才将ROI转正。纯靠SEO获取流量的时代已过去，付费投流成为新站冷启动的必选项',
                        source: '投放经验'
                    },
                    {
                        title: '海外支付稳定方案',
                        content: '开美国公司申请水星信用卡是相对稳定的路子，海外赚钱还能直接海外花。代办美国公司成本约¥2000元（首年），后续年审申报约¥4000+',
                        source: '支付方案'
                    },
                    {
                        title: 'Claude Code配置技巧',
                        content: '有条件用原版CC的还是用原版更好，没有条件用原版CC再用Kimi K2。K2版本能平替85%以上的功能，性价比较高',
                        source: '工具选择'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude生态封号风险加剧',
                        content: 'Anthropic官方Claude封号风险加剧，Anyrouter等中转服务频繁宕机，推动开发者大规模转向替代方案',
                        source: '平台风险'
                    },
                    {
                        title: 'SEO红利期结束',
                        content: '纯靠SEO获取流量的时代已经过去，新站想在短期内获得成功极其困难。成功的SEO需要大量且持续的外链建设和内容更新',
                        source: '市场变化'
                    },
                    {
                        title: '虚拟卡服务商危机',
                        content: 'Paygo、Wildcard等多家虚拟卡服务商接连出现问题，暴露出海外支付工具的稳定性风险',
                        source: '支付生态'
                    },
                    {
                        title: 'AI编程工具格局重塑',
                        content: '开发者从Cursor大规模迁移至VS Code + Claude Code组合，标志着AI编程工具生态的重新洗牌',
                        source: '工具生态'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code Windows安装',
                        content: 'npm install -g @anthropic-ai/claude-code 一站式安装命令',
                        source: '安装教程'
                    },
                    {
                        title: 'aicodemirror.com',
                        content: '注册链接：https://www.aicodemirror.com/register?invitecode=VST5S8，注册送6k积分',
                        source: '免费资源'
                    },
                    {
                        title: '豆包PC版语音输入',
                        content: '小排老师课程中演示的工具，提高AI对话效率',
                        source: '效率工具'
                    },
                    {
                        title: '汇丰新加坡VISA卡',
                        content: '门槛：国内汇丰存款¥50万，相对稳定的海外支付方案',
                        source: '支付方案'
                    },
                    {
                        title: '美国公司代办服务',
                        content: '首年约¥2000元，后续年审申报约¥4000+，可申请水星信用卡',
                        source: '公司注册'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Kimi K2使用成本',
                        content: '一天约¥20元\\n平替原版CC超85%\\nTier 1用户TPM临时加倍',
                        source: 'AI成本'
                    },
                    {
                        title: 'SEO外链成本',
                        content: '新词站点需1000+外链\\n需提交约8000条（通过率20-30%）\\n至少3个月才能见效',
                        source: 'SEO投入'
                    },
                    {
                        title: '付费投流成本',
                        content: 'ghibliai.ai案例\\n投放¥5000元广告\\nROI才转正',
                        source: '广告投放'
                    },
                    {
                        title: '海外公司成本',
                        content: '美国公司代办\\n首年¥2000元\\n年审申报¥4000+',
                        source: '公司费用'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '新站如何快速获得流量？',
                        answer: '纯靠SEO的时代已过去，新站至少需要3个月才能获得稳定流量。建议结合付费投流，参考ghibliai.ai投放¥5000元广告才将ROI转正的案例',
                        source: '流量获取'
                    },
                    {
                        question: 'Claude Code该用原版还是K2？',
                        answer: '有条件用原版CC的还是用原版更好，没有条件再用Kimi K2。K2能平替85%以上功能，一天成本约¥20元，性价比较高',
                        source: '工具选择'
                    },
                    {
                        question: 'Wildcard余额怎么办？',
                        answer: '赶快用完余额。官网恢复访问但仍无法提现，建议等待48小时后尝试消费。考虑转向更稳定的方案如开美国公司申请水星信用卡',
                        source: '资金安全'
                    },
                    {
                        question: '为什么要从Cursor迁移到VS Code？',
                        answer: 'VS Code中集成CC+K2/Gemini等模型的组合，比使用相对封闭的Cursor环境更灵活、成本更可控，成为开发者主流选择',
                        source: '工具迁移'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude官方封号风险',
                        content: 'Anthropic官方Claude封号风险加剧，Anyrouter等中转服务频繁宕机。建议准备多个备用方案，如Kimi K2等平替模型',
                        type: 'warning',
                        source: '账号风险'
                    },
                    {
                        title: '虚拟卡服务商风险',
                        content: 'Paygo紫卡易触发风控无售后，Wildcard无法登录和提现。用户余额面临损失风险，建议尽快消费余额或转向更稳定方案',
                        type: 'warning',
                        source: '支付风险'
                    },
                    {
                        title: 'SEO投入产出比风险',
                        content: '新站SEO至少需3个月，需要8000条外链提交。投入巨大但成功率低，上百个站可能只有几个成功',
                        type: 'info',
                        source: '投资风险'
                    }
                ]
            }
        },
        summary: '7月14日社群精华：Claude Code原生支持Windows引发工具生态剧变，SEO红利期结束付费投流成必选，虚拟卡服务商接连暴雷促寻稳定支付方案',
        highlights: [
            '🔄 CC生态剧变',
            '📉 SEO红利结束',
            '💳 支付工具暴雷',
            '🚀 VS Code崛起'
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
    console.log('✅ 2025-07-14 详细内容已更新');
    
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
parse20250714();