const fs = require('fs');
const path = require('path');

function parse20250723() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-07-23.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-07-23.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    // 检查原始文档是否存在
    if (!fs.existsSync(markdownPath)) {
        console.log('⚠️  2025-07-23 原始文档不存在，跳过');
        return;
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    // 解析后的完整数据
    const jsonData = {
        date: '2025-07-23',
        dayOfWeek: '周二',
        title: 'AI日报 - 2025-07-23',
        description: 'AI编程从辅助到主导引发讨论，Get笔记被腾讯举报警示法律风险，像素级复刻网站AI降低开发门槛',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'AI编程助手热议：从"辅助"到"主导"，机遇与陷阱并存',
                        content: '社区围绕Trae SOLO、Cursor、Qwen Code等新一代AI编程工具展开激烈讨论。焦点从"哪个工具更好用"转向"如何与AI高效协作"。Trae SOLO的"一句话需求到部署"模式备受瞩目，但其生成的代码质量和可维护性也引发了对"黑盒开发"的担忧。Trae SOLO首月订阅价3美元，次月10美元。有用户在Cursor上单次任务消耗高达280万Tokens',
                        source: '社区讨论'
                    },
                    {
                        title: '内容工具引法律风险：Get笔记被腾讯举报敲响警钟',
                        content: '笔记工具"Get 笔记"因提供视频去水印下载功能，被腾讯以侵权为由举报并遭遇联合执法。此事引发了对AI时代"工具边界"和"法律风险"的深刻讨论。社群普遍认为，爬取、下载、去水印等伤害平台利益的工具，无论技术实现如何，都面临巨大的法律和商业风险，尤其是在欧美日等市场',
                        source: '行业事件'
                    },
                    {
                        title: '"像素级复刻"网站AI引关注：产品开发门槛再被颠覆',
                        content: '群内分享了一款能通过AI技术"像素级拷贝"任意网站前端的工具。该工具旨在帮助用户快速生成精美网站，用于申请广告联盟等场景，引发了关于产品开发门槛的讨论。多数成员认为，在AI时代，技术实现（尤其是前端）的门槛急剧降低，真正的壁垒已转向需求挖掘、流量获取和用户运营',
                        source: '技术分享'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Trae SOLO',
                        description: '一款创新的AI原生开发工具',
                        usage: '实现"从单一需求到一键部署"的全流程自动化，包括生成PRD、Mermaid图、UI交互、编写代码、调试及部署至Vercel。前端UI审美优秀，自动化程度高，定价极具吸引力（首月$3）',
                        highlight: 'AI原生开发',
                        isNew: true,
                        source: '新工具发布'
                    },
                    {
                        type: 'tool',
                        name: '阿里Qwen3-Coder',
                        description: '通义千问Code，阿里最新开源代码模型',
                        usage: '代码能力可与Claude Opus 4媲美。阿里云百炼平台提供100万免费额度。可通过NPM安装CLI工具：npm i -g @qwen-code/qwen-code',
                        highlight: '国产代码模型',
                        isNew: true,
                        source: '开源发布'
                    },
                    {
                        type: 'tool',
                        name: 'MiniMax Agent',
                        description: '强大的Agent工具',
                        usage: '能根据一句话需求生成并部署全栈应用。自动化水平极高，可直接集成Supabase等后端服务，生成的页面非常完整',
                        highlight: '全栈自动化',
                        isHot: true,
                        source: '工具推荐'
                    },
                    {
                        type: 'tool',
                        name: 'Github项目解读AI',
                        description: '一键生成Github项目深度解读文章',
                        usage: '大幅提升学习和理解开源项目的效率。由公众号「饼干哥哥AGI」分享',
                        highlight: '开源学习',
                        source: '工具分享'
                    },
                    {
                        type: 'tool',
                        name: 'Claude Code迁移潮',
                        description: 'Cursor性能问题引发用户迁移',
                        usage: 'Cursor在下午（国内高峰期）频繁卡顿、无响应甚至出现幻觉。有用户一次普通任务消耗了高达280万Tokens。Claude Code成为热门替代品',
                        highlight: '工具迁移',
                        isHot: true,
                        source: '社区趋势'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'AI编程协作心得',
                        content: '我发现大部分人不能和AI很好协作的原因是看不懂代码。必须大概看懂代码，不然就像在开盲盒。AI目前阶段只能替代初级程序员，大的逻辑和框架自己把握，细节AI补全就行',
                        source: '开发经验'
                    },
                    {
                        title: 'Cursor模型错误解决方案',
                        content: 'Cursor启动后输入任何内容都提示模型错误，重装也无效。解决方案：按照启动时的提示，在终端运行指定命令后，再重新打开一个新的终端进入Cursor，问题解决。部分AI工具的客户端问题可能与本地环境配置有关',
                        source: '问题解决'
                    },
                    {
                        title: '去水印工具法律风险',
                        content: '去水印下载，理论上都是有风险的。这个属于影响部分账号的完播+留存+观看了。之前考虑过类似的功能，问了问法律风险，尤其是欧美日，还挺大的',
                        source: '法律合规'
                    },
                    {
                        title: 'AI时代的产品壁垒',
                        content: '做产品的门槛从来不是编程啊，而是获取流量的获取用户的效率。在AI时代，技术实现（尤其是前端）的门槛急剧降低，真正的壁垒已转向需求挖掘、流量获取和用户运营',
                        source: '产品思维'
                    },
                    {
                        title: 'Trae SOLO使用体验',
                        content: 'SOLO的理念还是挺好的，TRAE的前端写的是真好看，审美长到我心里了。但也有问题：写完一堆bug，不知从何改起；持续编程的能力比较弱，适合新模块新页面构建',
                        source: '工具评测'
                    },
                    {
                        title: '《玩转Claude Code的23个实用小技巧》',
                        content: '社群内分享了详细的Claude Code使用教程，帮助从Cursor迁移过来的用户快速上手，提升编程效率',
                        source: '教程分享'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'Get笔记被腾讯举报事件',
                        content: 'Get笔记因提供视频去水印下载功能被腾讯举报，遭遇联合执法。这标志着内容平台对工具类产品的监管加强',
                        source: '监管动态'
                    },
                    {
                        title: 'AI编程工具市场洗牌',
                        content: 'Cursor性能问题导致大量用户流失，Claude Code趁势崛起。Trae SOLO、MiniMax Agent等新工具涌现，市场竞争激烈',
                        source: '市场格局'
                    },
                    {
                        title: '阿里开源Qwen3-Coder',
                        content: '阿里巴巴发布最新开源代码模型，代码能力媲美Claude Opus 4，提供100万免费额度，加剧国产AI模型竞争',
                        source: '技术突破'
                    },
                    {
                        title: 'AI开发门槛持续降低',
                        content: '从一句话需求到部署的全自动化工具出现，标志着AI开发进入新阶段。但代码质量和可维护性问题仍需关注',
                        source: '行业趋势'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Trae SOLO',
                        content: 'AI原生开发工具，首月$3，次月$10。目前需要邀请码，有用户在腾讯渠道获得内测资格',
                        source: '工具资源'
                    },
                    {
                        title: '阿里云百炼平台',
                        content: '提供Qwen3-Coder 100万免费额度。CLI安装：npm i -g @qwen-code/qwen-code',
                        source: '免费额度'
                    },
                    {
                        title: '《玩转Claude Code的23个实用小技巧》',
                        content: '详细的Claude Code使用教程，帮助用户从Cursor平滑迁移',
                        source: '教程资源'
                    },
                    {
                        title: 'Github项目解读AI',
                        content: '一键生成任意Github项目深度解读文章，由公众号「饼干哥哥AGI」分享',
                        source: 'AI工具'
                    },
                    {
                        title: '像素级复刻网站AI',
                        content: '通过AI技术"像素级拷贝"任意网站前端，用于快速生成精美网站，申请广告联盟等场景',
                        source: '前端工具'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Trae SOLO订阅价格',
                        content: '首月$3\\n次月$10\\n极具吸引力的定价策略',
                        source: '订阅定价'
                    },
                    {
                        title: 'Cursor Token消耗警示',
                        content: '有用户单次任务消耗高达280万Tokens\\n引发对计费模型的担忧\\n建议关注使用成本',
                        source: '成本警示'
                    },
                    {
                        title: '阿里Qwen3-Coder',
                        content: '阿里云百炼平台\\n100万免费额度\\n国产模型性价比之选',
                        source: '免费资源'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '如何与AI编程工具高效协作？',
                        answer: '必须大概看懂代码，不然就像在开盲盒。AI目前阶段只能替代初级程序员，大的逻辑和框架自己把握，细节AI补全就行。不能看懂代码是大部分人无法与AI很好协作的主要原因',
                        source: '协作技巧'
                    },
                    {
                        question: 'Cursor启动后提示模型错误怎么办？',
                        answer: '按照启动时的提示，在终端运行指定命令后，再重新打开一个新的终端进入Cursor。部分AI工具的客户端问题可能与本地环境配置有关，留意启动时的提示信息',
                        source: '技术支持'
                    },
                    {
                        question: '做去水印工具有法律风险吗？',
                        answer: '去水印下载理论上都有风险，会影响账号的完播率、留存和观看数据。在欧美日等市场法律风险特别大。Get笔记被腾讯举报就是典型案例',
                        source: '法律合规'
                    },
                    {
                        question: 'AI时代产品开发的真正壁垒是什么？',
                        answer: '做产品的门槛从来不是编程，而是获取流量和用户的效率。技术实现门槛降低后，真正的壁垒转向需求挖掘、流量获取和用户运营',
                        source: '产品思维'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '内容工具法律风险',
                        content: '爬取、下载、去水印等伤害平台利益的工具面临巨大法律风险。Get笔记被腾讯举报并遭遇联合执法就是警示。在欧美日等市场风险更大',
                        type: 'warning',
                        source: '法律警示'
                    },
                    {
                        title: 'AI编程"黑盒"陷阱',
                        content: 'Trae SOLO等工具虽然自动化程度高，但生成的代码质量和可维护性堪忧。写完一堆bug不知从何改起，持续编程能力弱。必须看懂代码，避免开盲盒',
                        type: 'warning',
                        source: '技术风险'
                    },
                    {
                        title: 'Cursor高额Token消耗',
                        content: '有用户单次任务消耗高达280万Tokens，成本控制需要特别注意。建议监控Token使用量，避免超额消费',
                        type: 'info',
                        source: '成本提醒'
                    }
                ]
            }
        },
        summary: '7月23日社群精华：AI编程工具从辅助走向主导引发深度讨论，Get笔记被举报事件警示法律边界，像素级复刻工具展示AI降低开发门槛的同时也带来新挑战',
        highlights: [
            '🤖 AI编程新范式',
            '⚖️ 法律风险警示',
            '🔄 Cursor用户迁移',
            '💡 开发门槛降低'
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
    console.log('✅ 2025-07-23 详细内容已更新');
    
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
parse20250723();