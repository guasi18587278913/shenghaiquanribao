const fs = require('fs');
const path = require('path');

function parse20250612() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-06-12.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-06-12.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-06-12',
        dayOfWeek: '周三',
        title: 'AI日报 - 2025-06-12',
        description: '今日焦点：OpenAI大规模封号潮引发支付渠道和IP安全讨论，Cursor顾此失彼问题获解决方案，MCP插件配置难题集中爆发，AI代码教学Prompt分享。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'OpenAI账号大规模封禁',
                        content: '1美元Team账号和野卡支付成重灾区，社群探讨安全支付渠道和申诉策略',
                        source: 'Dave、曦演、柯比特等'
                    },
                    {
                        title: 'Cursor功能冲突解决',
                        content: '新增B功能导致A功能丢失，需限定调整范围并合理拆分代码',
                        source: 'Moore助教'
                    },
                    {
                        title: 'AI代码逐行解释Prompt',
                        content: '让AI详细说明每步操作如何影响数据库，达到极细分析粒度',
                        source: '阿泽kk'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'O3 vs O3 Pro',
                        description: '模型对比分析',
                        usage: 'Team账号O3 Pro每月仅12次，O3足够日常使用，Pro思考可达10分钟',
                        highlight: '不要盲目升级',
                        source: 'liuxiaopai'
                    },
                    {
                        type: 'tool',
                        name: 'Gemini 2.5 Pro',
                        description: '新模型表现优秀',
                        usage: '禁言群已推荐，表现确实很好，值得关注使用',
                        highlight: '性能出色',
                        isHot: true,
                        source: 'liuxiaopai'
                    },
                    {
                        type: 'tool',
                        name: 'Drizzle ORM',
                        description: '数据库ORM工具',
                        usage: '与Next.js结合使用非常方便，将更新到课程中',
                        highlight: 'Next.js最佳搭档',
                        isNew: true,
                        source: '交流1群学员'
                    },
                    {
                        type: 'tool',
                        name: 'MCP插件',
                        description: 'More Context Please',
                        usage: '关闭梯子再试，或将package.json中npx改为cmd',
                        highlight: '配置技巧多',
                        source: 'Moore助教、路飞'
                    },
                    {
                        type: 'tool',
                        name: 'sms-active',
                        description: '海外接码平台',
                        usage: '注册Claude Code等海外服务时使用',
                        highlight: '接码可靠',
                        source: '交流1群学员'
                    },
                    {
                        type: 'tool',
                        name: 'Dia邀请码',
                        description: 'AI浏览器工具',
                        usage: '开放邀请，每人有3个邀请码可分享',
                        highlight: '限量邀请',
                        source: '交流1群学员'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: '安全支付渠道策略',
                        content: 'Google Play+国内信用卡，或美区Apple ID+礼品卡，有效隔离支付信息',
                        source: '交流1群学员'
                    },
                    {
                        title: 'Claude免税州税号',
                        content: '添加免税州税号可免除消费税，一年节省约50美金',
                        source: '交流2群学员'
                    },
                    {
                        title: '账号恢复内幕',
                        content: '联系OpenAI内部工作人员，证明账号价值或KOL身份，可走快捷通道恢复',
                        source: '交流1群学员'
                    },
                    {
                        title: 'Cursor防冲突技巧',
                        content: '提示词加入"不要改动之前的代码，确保之前功能正常运行"，配合git版本控制',
                        source: '交流1群学员'
                    },
                    {
                        title: 'MCP配置解决方案',
                        content: '关闭VPN、去掉@latest、先npm install再npx启动，避免超时',
                        source: '社群集体智慧'
                    },
                    {
                        title: 'Python部署平台选择',
                        content: 'fly.io推荐，vultr老牌稳定，railway需注意账单，避免国人商家',
                        source: 'liuxiaopai等'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'OpenAI风控升级',
                        content: '针对1美元优惠和野卡开通账号清理，"OpenAI的羊毛就没让人舒服过"',
                        source: '社群共识'
                    },
                    {
                        title: 'API vs Agent本质区别',
                        content: 'API只是模型本身，官方版是Agent能调用工具、联网、记住偏好',
                        source: 'liuxiaopai'
                    },
                    {
                        title: 'cn2 gia关键词',
                        content: 'YouTube搜索科学上网，获取干净IP的关键搜索词',
                        source: 'Moore助教'
                    },
                    {
                        title: '晚间实战分享预告',
                        content: '李江老师分享"新手如何一步步打磨产品界面交互"',
                        source: '官方通知'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'AI代码教学Prompt',
                        content: '让AI逐行解释代码执行逻辑，详细说明每步如何影响数据库',
                        source: '阿泽kk'
                    },
                    {
                        title: '安全支付方案',
                        content: 'Google Play隔离法、美区Apple ID+礼品卡、免税州税号',
                        source: '多位学员验证'
                    },
                    {
                        title: '科学上网关键词',
                        content: 'cn2 gia - 用于寻找稳定高质量网络线路',
                        source: 'Moore助教'
                    },
                    {
                        title: 'Python部署平台',
                        content: 'fly.io、vultr、railway推荐，避免ClawCloud Run',
                        source: '社群讨论'
                    },
                    {
                        title: 'MCP配置技巧',
                        content: '关VPN、去@latest、改npx为cmd等多种解决方案',
                        source: '集体经验'
                    },
                    {
                        title: '手册优化建议',
                        content: '将【加餐】改为【日期更新】如【6.12更新】更直观',
                        source: '交流2群学员'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude订阅省钱',
                        content: '免税州税号\\n一年节省50美金\\n合法避税方法',
                        source: '交流2群学员'
                    },
                    {
                        title: 'O3 Pro使用限制',
                        content: 'Team账号每月12次\\n思考时间10+分钟\\n不值得盲目升级',
                        source: 'liuxiaopai'
                    },
                    {
                        title: '支付渠道成本',
                        content: '野卡高风险\\nGoogle Play安全\\nApple礼品卡稳定',
                        source: '社群验证'
                    },
                    {
                        title: '部署平台费用',
                        content: 'fly.io有免费额度\\nvultr无免费需付费\\nrailway注意账单',
                        source: '平台对比'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Cursor新功能导致旧功能丢失怎么办？',
                        answer: '限定调整范围、合理拆分代码、提示词加限制条件、使用git版本控制',
                        source: 'Moore助教'
                    },
                    {
                        question: 'OpenAI账号被封如何恢复？',
                        answer: '官方申诉成功率低，联系内部工作人员证明价值可走快捷通道',
                        source: '交流1群学员'
                    },
                    {
                        question: 'MCP插件配置失败怎么解决？',
                        answer: '关闭VPN、去掉@latest、先npm install、改npx为cmd',
                        source: '路飞、Moore助教'
                    },
                    {
                        question: '如何获得干净的IP？',
                        answer: 'YouTube搜索科学上网，关键词cn2 gia寻找稳定线路',
                        source: 'Moore助教'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '野卡支付高风险',
                        content: 'OpenAI重点清理野卡账号，建议使用正规支付渠道',
                        type: 'warning',
                        source: '封号潮验证'
                    },
                    {
                        title: '国人商家不稳定',
                        content: 'ClawCloud Run被反映限速不稳定，避免使用国人VPS商家',
                        type: 'warning',
                        source: '交流2群学员'
                    },
                    {
                        title: 'O3 Pro成本陷阱',
                        content: '每月仅12次使用，思考时间长，不要为此盲目升级Team',
                        type: 'info',
                        source: 'liuxiaopai'
                    }
                ]
            }
        },
        summary: 'OpenAI封号潮震动社群，安全支付和IP策略成焦点，Cursor使用技巧和MCP配置难题获解决',
        highlights: ['🚨 OpenAI封号潮', '💳 安全支付方案', '🔧 Cursor防冲突', '🌐 cn2 gia关键词']
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-06-12 详细内容已更新');
    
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
parse20250612();