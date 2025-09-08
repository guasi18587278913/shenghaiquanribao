const fs = require('fs');
const path = require('path');

function parse20250603() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-06-03.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-06-03.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-06-03',
        dayOfWeek: '周一',
        title: 'AI日报 - 2025-06-03',
        description: '今日重点关注Cursor安全风险防范（GavinHawk C盘误删事件），Git工作流规范，支付集成经验分享，MCP插件提效方案深入。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor误删C盘事件',
                        content: 'GavinHawk因Cursor执行删除命令时路径解析问题导致C盘个人文件夹被误删，引发安全讨论',
                        source: 'GavinHawk'
                    },
                    {
                        title: 'Git工作流规范分享',
                        content: 'Rand0mWalk分享详细的Git分支策略与Vercel自动部署流程，获广泛认可',
                        source: 'Rand0mWalk'
                    },
                    {
                        title: 'StarterKit支付集成',
                        content: '不晚、夕远成功调通Creem.io支付和订阅功能，分享webhook配置经验',
                        source: '不晚、夕远'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Cursor安全防范',
                        description: '因误删事件总结的安全措施',
                        usage: '项目不放C盘，关闭命令自动执行，逐条Accept修改，谨慎执行删除命令',
                        highlight: 'Moore建议创建独立项目文件夹',
                        isUpdate: true,
                        source: 'Moore助教、青竹'
                    },
                    {
                        type: 'tool',
                        name: 'ClickVibe v0.2.5',
                        description: '网页深度复刻工具更新',
                        usage: '支持从Lovable页面深度拷贝UI到Cursor，提供修改现有项目文案功能',
                        highlight: '大铭提供两个演示视频',
                        isUpdate: true,
                        source: '大铭🌱'
                    },
                    {
                        type: 'tool',
                        name: 'Disk Drill',
                        description: '数据恢复工具',
                        usage: '用于恢复误删文件，GavinHawk事件后MG推荐',
                        highlight: '支持深度扫描恢复',
                        source: 'MG'
                    },
                    {
                        type: 'tool',
                        name: 'Folo App',
                        description: 'RSS信息追踪工具',
                        usage: '追踪特定博主或信息源更新',
                        highlight: '支持多平台订阅',
                        source: '张热烈啊'
                    },
                    {
                        type: 'tool',
                        name: 'Deepinfra.com',
                        description: '廉价API服务平台',
                        usage: '提供便宜的TTS和图像生成API服务',
                        highlight: 'FLUX-1-schnell等模型',
                        isNew: true,
                        source: '不晚'
                    },
                    {
                        type: 'tool',
                        name: 'QQ录屏',
                        description: 'Windows内置录屏工具',
                        usage: 'Ctrl+Alt+R快捷键启动录屏',
                        highlight: '轻量级免费方案',
                        source: '判官'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'C盘误删教训总结',
                        content: 'VSCode settings.json变量路径与实际执行路径混淆导致。建议：逐条Accept修改、谨慎执行删除、定时备份、项目不放C盘',
                        source: 'GavinHawk'
                    },
                    {
                        title: 'Git分支管理策略',
                        content: 'main主分支->dev/feature分支开发->git push->Vercel Preview->PR合并到main->Production部署',
                        source: 'Rand0mWalk'
                    },
                    {
                        title: 'Creem.io支付集成',
                        content: 'StarterKit中promotion_code可能是必填项，需配置webhook URL，处理Supabase数据同步',
                        source: '不晚'
                    },
                    {
                        title: 'Cursor Rules配置',
                        content: '通过User Rules和Project Rules规范AI行为，使用.md文件@AI约束代码生成',
                        source: 'Kyro、Moore助教'
                    },
                    {
                        title: 'PUA AI沟通技巧',
                        content: '通过特定提问引导AI深入思考，解决API Key暴露等复杂问题',
                        source: '夕远'
                    },
                    {
                        title: 'Supabase多环境',
                        content: '配置开发、测试、生产多个项目环境，隔离数据和配置',
                        source: '刘小排'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'TTS API效果对比',
                        content: '阿里云便宜，抖音Seed效果好，Minimax中等，ElevenLabs质量高但贵',
                        source: '银河星游、小排老师'
                    },
                    {
                        title: 'Flux系列模型应用',
                        content: 'Flux Kontext Pro用于精细图像编辑，Replicate/Fal.ai平台提供服务',
                        source: '良辰美、Moore助教'
                    },
                    {
                        title: 'Lovable技术栈迁移',
                        content: 'Vite+React架构迁移到Next.js存在技术成本，API调用需重新适配',
                        source: '叫我果果'
                    },
                    {
                        title: 'DeepSeek系统设计',
                        content: '适合早期系统设计和流程图绘制，辅助架构规划',
                        source: 'tothegump'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Git工作流指南',
                        content: 'Rand0mWalk详细分享：git pull->checkout分支->开发->push->Preview->PR->merge->Production',
                        source: 'Rand0mWalk'
                    },
                    {
                        title: 'Deepinfra API',
                        content: 'https://deepinfra.com/black-forest-labs/FLUX-1-schnell - 廉价图像及TTS服务',
                        source: '不晚'
                    },
                    {
                        title: 'OpenAI Function Calling',
                        content: 'https://platform.openai.com/docs/guides/function-calling',
                        source: '萌面侠'
                    },
                    {
                        title: '如何用好经验认知',
                        content: '刘小排老师文章：https://t.zsxq.com/qsNSR',
                        source: '良辰美'
                    },
                    {
                        title: 'Shipany.ai优惠码',
                        content: '使用"SCAI"需在中文页面自定义折扣码处输入',
                        source: 'Seekload'
                    },
                    {
                        title: 'ClickVibe演示视频',
                        content: '1.修改现有项目文案 2.从Lovable深度拷贝UI到Cursor',
                        source: '大铭🌱'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude 4模型费用',
                        content: '0.5x版可用1000次\n搭配免费Gemini-Flash-2.5平衡成本',
                        source: 'Moore助教'
                    },
                    {
                        title: 'Deepinfra定价',
                        content: 'TTS和图像生成API\n价格比主流平台便宜30-50%',
                        source: '不晚'
                    },
                    {
                        title: 'Creem.io手续费',
                        content: '支付手续费约2.9%+固定费用\n需考虑到定价策略中',
                        source: '不晚'
                    },
                    {
                        title: 'Shipany.ai折扣',
                        content: '优惠码SCAI\n需在中文界面操作',
                        source: 'Seekload'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '如何防止Cursor误删文件？',
                        answer: '项目不放C盘，关闭自动执行，逐条检查修改，使用Git备份，谨慎处理删除命令',
                        source: 'GavinHawk、Moore助教'
                    },
                    {
                        question: 'StarterKit支付如何配置？',
                        answer: '配置webhook URL，处理promotion_code字段，同步Supabase数据，测试环境先调通',
                        source: '不晚、夕远'
                    },
                    {
                        question: 'Vercel多分支如何部署？',
                        answer: '主分支自动部署Production，其他分支自动部署Preview，通过PR合并触发生产部署',
                        source: 'Rand0mWalk'
                    },
                    {
                        question: '如何恢复误删文件？',
                        answer: '使用Disk Drill等数据恢复工具，尽快停止写入操作，进行深度扫描恢复',
                        source: 'MG'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor文件操作风险',
                        content: 'AI执行删除命令可能误删重要文件，务必做好备份，谨慎授权高危操作',
                        type: 'danger',
                        source: 'GavinHawk事件'
                    },
                    {
                        title: 'API密钥安全',
                        content: '.env.local需UTF-8编码，确保加入.gitignore，Vercel环境变量正确配置',
                        type: 'warning',
                        source: '红鲤鱼与绿鲤鱼与驴'
                    },
                    {
                        title: 'Git操作规范',
                        content: '正确配置user.name/email，规范使用分支策略，避免直接在main分支开发',
                        type: 'info',
                        source: '夕远'
                    }
                ]
            }
        },
        summary: 'Cursor安全风险获重视，Git工作流规范确立，支付集成经验分享，开发安全SOP形成',
        highlights: ['⚠️ Cursor安全防范', '🔀 Git工作流', '💳 支付集成', '🛡️ 数据恢复']
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-06-03 详细内容已更新');
    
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
parse20250603();