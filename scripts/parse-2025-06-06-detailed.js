const fs = require('fs');
const path = require('path');

function parse20250606() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-06-06.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-06-06.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-06-06',
        dayOfWeek: '周四',
        title: 'AI日报 - 2025-06-06',
        description: '今日重磅：Gemini 2.5 Pro超越Claude 4，WILL项目上线Product Hunt，学员开源支付集成项目，MVP开发工作流深度讨论。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Gemini 2.5 Pro爆发',
                        content: '刘小排实测0605版本性能超越Claude 4 Sonet，成为Cursor新首选模型',
                        source: '刘小排'
                    },
                    {
                        title: 'aihot.video上线PH',
                        content: 'WILL的AI短视频趋势分析网站正式上线Product Hunt，获社群支持',
                        source: 'WILL'
                    },
                    {
                        title: '支付项目开源',
                        content: '学员开源集成Stripe和Creem支付功能的完整项目，提供宝贵参考',
                        source: 'wxid_8riqfa4drs6222'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Gemini 2.5 Pro',
                        description: '6月5日更新版本，性能大幅提升',
                        usage: 'Cursor中替代Claude 4 Sonet的新选择，性能更强',
                        highlight: '刘小排亲测推荐',
                        isUpdate: true,
                        source: 'Google'
                    },
                    {
                        type: 'tool',
                        name: 'aihot.video',
                        description: 'AI YouTube Shorts趋势分析',
                        usage: '追踪爆款短视频，发现内容趋势、关键词和频道',
                        highlight: '已上线Product Hunt',
                        isNew: true,
                        source: 'WILL'
                    },
                    {
                        type: 'tool',
                        name: 'Google Veo-3 API',
                        description: '视频生成API',
                        usage: 'Replicate平台上线，约$6/视频',
                        highlight: '最新视频生成技术',
                        isNew: true,
                        source: 'Google'
                    },
                    {
                        type: 'tool',
                        name: 'Coze/n8n',
                        description: 'MVP后端快速实现工具',
                        usage: '低代码搭建后端API，避免早期过度工程化',
                        highlight: 'Moore助教推荐MVP首选',
                        source: 'Moore助教'
                    },
                    {
                        type: 'tool',
                        name: '支付集成开源项目',
                        description: '套壳FLUX KONTEXT+支付功能',
                        usage: '成功集成Stripe和Creem，提供完整代码参考',
                        highlight: '探索一个月的成果开源',
                        isNew: true,
                        source: 'wxid_8riqfa4drs6222'
                    },
                    {
                        type: 'tool',
                        name: '视频生成工具',
                        description: '自带字幕解说的视频生成',
                        usage: '成本约$0.07/条，后续优化图片质量',
                        highlight: '成本控制出色',
                        source: '萌面侠'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'MVP开发哲学',
                        content: 'UI/UX先行，后端用Coze/n8n快速实现，避免因产品调整导致后端重构',
                        source: 'Moore助教'
                    },
                    {
                        title: '高阶Cursor技巧',
                        content: '需求文档->To-do List->Checklist，让Cursor对照清单逐步完成任务',
                        source: '交流1群学员'
                    },
                    {
                        title: '复杂Bug提问心法',
                        content: '1.背景要全(含骚操作) 2.资料要足(所有文件+报错) 3.问题要关联(全局观)',
                        source: '闻鉴-广州'
                    },
                    {
                        title: 'Supabase本地开发坑',
                        content: '登录失败需添加重定向URL，数据不显示需修改RLS权限策略',
                        source: 'CHK Yes'
                    },
                    {
                        title: 'Prompt工程实践',
                        content: '早期结构化(角色/目标/步骤/输出)更适合开发，提供游戏落地页完整示例',
                        source: 'Moore助教'
                    },
                    {
                        title: 'IP纯净度影响',
                        content: 'O3(GPT-4o)模型性能可能受IP影响，不纯净IP建议用Claude 4',
                        source: '交流2群学员'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'LangGraph vs n8n',
                        content: 'LangGraph定制化高但开发复杂，n8n插件化适合快速原型',
                        source: 'Moore助教'
                    },
                    {
                        title: 'Cursor账号风控',
                        content: '海鲜市场账号易被封，价格敏感用户建议用ask模式gemini 2.5 flash',
                        source: 'Moore助教'
                    },
                    {
                        title: '课程内容梳理',
                        content: '博子手动梳理基础篇内容分享到知识星球，获教练点赞',
                        source: '博子'
                    },
                    {
                        title: '杭州线下课',
                        content: '6月21-22日举办，6月9日开放少量补报名额',
                        source: '官方'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Veo-3 API链接',
                        content: 'https://replicate.com/google/veo-3 - 约$6/视频',
                        source: '交流2群'
                    },
                    {
                        title: '游戏落地页Prompt',
                        content: 'Moore助教分享的专业级完整Prompt示例，含SEO、配色等模块',
                        source: 'Moore助教'
                    },
                    {
                        title: '课程基础篇梳理',
                        content: 'https://t.zsxq.com/tj2i7 - 博子整理的知识星球链接',
                        source: '博子'
                    },
                    {
                        title: '结构化提示词Wiki',
                        content: 'https://waytoagi.feishu.cn/wiki/UFvBw98foiTar5kmKrtcM5Ktn9f',
                        source: 'Moore助教'
                    },
                    {
                        title: '美区Apple ID教程',
                        content: '通过礼品卡购买GPT的生财教程',
                        source: '交流2群'
                    },
                    {
                        title: '开源支付项目',
                        content: 'Stripe+Creem集成的完整代码仓库',
                        source: 'wxid_8riqfa4drs6222'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Veo-3视频生成',
                        content: '约$6/视频\nReplicate平台计费',
                        source: 'Google'
                    },
                    {
                        title: '视频生成成本',
                        content: '约$0.07/条\n含字幕解说\n成本控制优秀',
                        source: '萌面侠'
                    },
                    {
                        title: 'ChatGPT Team续费',
                        content: '通过邮件链接取消\n避免自动续费',
                        source: '学员分享'
                    },
                    {
                        title: '野卡支付方案',
                        content: '成功支付ChatGPT Team\n美区Apple ID+礼品卡替代',
                        source: 'kingy123'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '如何写好Prompt？',
                        answer: '早期用结构化(角色/目标/步骤/输出)，参考Moore助教的落地页完整示例',
                        source: 'Moore助教'
                    },
                    {
                        question: 'Supabase本地开发问题？',
                        answer: 'Auth设置添加重定向URL，数据库修改RLS权限策略',
                        source: 'CHK Yes'
                    },
                    {
                        question: 'MVP后端如何快速实现？',
                        answer: '用Coze或n8n低代码工具，避免早期过度工程化和重构成本',
                        source: 'Moore助教'
                    },
                    {
                        question: '如何解决复杂Bug？',
                        answer: '新建聊天，提供完整背景、所有文件和报错，关联问题一次性给AI',
                        source: '闻鉴-广州'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '账号风控风险',
                        content: '海鲜市场Cursor账号易被封，建议使用正规渠道',
                        type: 'danger',
                        source: '交流2群'
                    },
                    {
                        title: 'IP纯净度影响',
                        content: '不纯净IP影响O3模型性能，建议切换Claude 4',
                        type: 'warning',
                        source: '学员反馈'
                    },
                    {
                        title: '盗版课程警惕',
                        content: '社群对盗版抵制明确，行动迅速',
                        type: 'info',
                        source: '社群共识'
                    }
                ]
            }
        },
        summary: 'Gemini 2.5 Pro性能爆发超越Claude 4，MVP开发工作流确立，支付集成项目开源共享',
        highlights: ['🚀 Gemini 2.5 Pro', '📊 aihot.video上线', '💰 支付项目开源', '🔧 MVP工作流']
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-06-06 详细内容已更新');
    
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
parse20250606();