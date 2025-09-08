const fs = require('fs');
const path = require('path');

function parse20250607() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-06-07.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-06-07.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-detailed-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-06-07',
        dayOfWeek: '周五',
        title: 'AI日报 - 2025-06-07',
        description: '今日重磅：3D模型项目成功出单，Cursor Rules威胁式提示词引热议，Claude Code安装难题集中爆发，Git版本控制重要性凸显。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: '3D模型项目成功出单',
                        content: '通过fal.ai平台实现商业化，单次生成约0.7元，已消费12美金，完成0到1突破',
                        source: '交流1群学员'
                    },
                    {
                        title: '威胁式Rules提升AI效果',
                        content: '设定"为母治病需赚10亿美金"背景故事，提升AI编程专注度和准确性',
                        source: '交流1群学员'
                    },
                    {
                        title: 'Claude Code安装困难',
                        content: '多人遇到ERR_BAD_REQUEST错误，需纯净海外IP和WSL环境，第三方路由成解决方案',
                        source: '青雨等多位学员'
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'fal.ai平台',
                        description: '3D模型生成服务',
                        usage: '成功实现商业化，冷启动优于Replicate，成本约0.7元/次',
                        highlight: '已有项目成功出单',
                        isHot: true,
                        source: '交流1群学员'
                    },
                    {
                        type: 'tool',
                        name: 'Claude Code Router',
                        description: '第三方API路由工具',
                        usage: '通过OpenRouter使用更便宜的Claude API，解决官方安装问题',
                        highlight: 'GitHub开源项目',
                        isNew: true,
                        source: '交流2群学员'
                    },
                    {
                        type: 'tool',
                        name: 'Cursor MCP',
                        description: '模型控制面板',
                        usage: '通过npx命令自动添加新MCP到配置文件，支持顺序思维插件',
                        highlight: '可安装多个MCP',
                        isUpdate: true,
                        source: '小排老师'
                    },
                    {
                        type: 'tool',
                        name: 'SwitchyOmega替代',
                        description: '自制代理插件',
                        usage: '用Cursor模仿SwitchyOmega功能开发，解决新版Chrome不支持问题',
                        highlight: '自己动手丰衣足食',
                        source: '交流1群学员'
                    },
                    {
                        type: 'tool',
                        name: 'Docker部署',
                        description: 'Vercel替代方案',
                        usage: '解决Vercel权限问题，边部署边纠错',
                        highlight: '成功规避C盘扫描问题',
                        source: '交流2群学员'
                    },
                    {
                        type: 'tool',
                        name: 'awesome-cursorrules',
                        description: 'Cursor Rules库',
                        usage: '大型项目友好的规则集合，提供多种场景模板',
                        highlight: 'GitHub开源资源',
                        source: '交流1群学员'
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: 'Creem支付403错误处理',
                        content: '准备详细英文邮件，列出请求地址、API Key、产品ID、Trace ID，向官方求助',
                        source: '交流2群学员'
                    },
                    {
                        title: '威胁式Rules技巧',
                        content: '通过情感背景故事提升AI专注度，可测试上下文长度，效果确有提升',
                        source: '交流1群学员'
                    },
                    {
                        title: '单线程工作流',
                        content: '每个Cursor窗口只完成一个功能，避免长对话导致AI性能下降和混乱',
                        source: '交流2群共识'
                    },
                    {
                        title: 'Git版本控制必要性',
                        content: '代码改乱时果断回退，学习add/commit/push区别，使用GitHub Desktop管理',
                        source: '周彦君 Heidi'
                    },
                    {
                        title: 'AI侦探学习法',
                        content: '让AI像讲故事一样解释代码和BUG，把枯燥调试变得有趣高效',
                        source: '交流2群学员'
                    },
                    {
                        title: '代理设置技巧',
                        content: 'node.js进程需设置全局代理或IP代理，命令行用export https_proxy',
                        source: '王马扎-杭州、良辰美'
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: '模型性能对比',
                        content: 'Claude 4像中级程序员，Claude 3.7像新毕业生，Gemini 2.5内心戏太多但解释清晰',
                        source: '多位学员实测'
                    },
                    {
                        title: '3位学员项目出单',
                        content: '同日有3位伙伴私聊告知项目成功出单，社群学习氛围价值凸显',
                        source: '助教/核心成员'
                    },
                    {
                        title: 'AI PPT市场机会',
                        content: 'ChatPDF生成PPT体验好，Gamma商业场合不足，领域存在优化空间',
                        source: '交流1群学员'
                    },
                    {
                        title: 'Creem审核难度',
                        content: '云蔓老师感叹"过审得掉层皮"，但积累了宝贵经验',
                        source: '云蔓老师'
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude Code Router',
                        content: 'https://github.com/musistudio/claude-code-router - 第三方API路由',
                        source: '交流2群学员'
                    },
                    {
                        title: 'awesome-cursorrules',
                        content: 'https://github.com/PatrickJS/awesome-cursorrules - 大型项目规则库',
                        source: '交流1群学员'
                    },
                    {
                        title: '前端入门视频',
                        content: 'https://www.bilibili.com/video/BV1Wr4y1R7Bd - HTML/CSS优质教程',
                        source: '交流1群学员'
                    },
                    {
                        title: '顺序思维MCP',
                        content: 'npx -y @smithery/cli@latest install @smithery-ai/server-sequential-thinking',
                        source: '交流1群学员'
                    },
                    {
                        title: 'API问题处理文档',
                        content: '飞书文档（部分学员无权限）',
                        source: '小排老师'
                    },
                    {
                        title: '项目拆解小群',
                        content: '学员提议建立专门沟通项目拆解的小群，获多人响应',
                        source: '交流1群学员'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'fal.ai成本',
                        content: '3D模型生成约0.7元/次\n已消费12美金\n冷启动优于Replicate',
                        source: '交流1群学员'
                    },
                    {
                        title: 'Claude API对比',
                        content: '官方需纯净IP成本高\n第三方路由更便宜\nClaude Code Router可节省费用',
                        source: '社群讨论'
                    },
                    {
                        title: 'Cursor配置',
                        content: '.cursorrules项目级\nrules系统级\nMCP可叠加安装',
                        source: '学员讨论'
                    },
                    {
                        title: '模型选择成本',
                        content: 'Claude 4效果好但贵\nGemini 2.5便宜但不稳定\n根据任务选择模型',
                        source: '实践总结'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: 'Claude Code安装失败怎么办？',
                        answer: '需纯净海外IP，Windows用WSL，或使用claude-code-router第三方路由',
                        source: '青雨等学员'
                    },
                    {
                        question: '如何安装多个MCP？',
                        answer: '配置文件是JSON数组，用npx命令自动添加新MCP到配置',
                        source: '离心之巅、小排老师'
                    },
                    {
                        question: 'Cursor自动commit怎么禁止？',
                        answer: '在Cursor设置deny list，拒绝自动执行git命令',
                        source: '交流2群学员'
                    },
                    {
                        question: '代码改乱了怎么办？',
                        answer: '使用Git版本控制，学习add/commit/push，用GitHub Desktop管理',
                        source: '多位学员'
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor自动操作风险',
                        content: '修复bug后会自动commit和push，建议设置deny list防止误操作',
                        type: 'warning',
                        source: '交流2群学员'
                    },
                    {
                        title: '长对话性能下降',
                        content: '建议单线程工作，每个窗口只处理一个功能，避免AI混乱',
                        type: 'info',
                        source: '社群共识'
                    },
                    {
                        title: '网络IP要求',
                        content: 'Claude Code需纯净海外IP，建议指纹浏览器+静态住宅IP',
                        type: 'warning',
                        source: '多位学员经验'
                    }
                ]
            }
        },
        summary: '3D模型项目成功出单鼓舞士气，威胁式Rules创新提升AI效果，Claude Code安装难题有解',
        highlights: ['💰 项目成功出单', '🎯 威胁式Rules', '🔧 Claude Code Router', '📦 Git版本控制']
    };
    
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-06-07 详细内容已更新');
    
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
parse20250607();