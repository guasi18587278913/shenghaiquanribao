const fs = require('fs');
const path = require('path');

function parse20250523() {
    const markdownPath = path.join(__dirname, '..', '历史日报整理', '原始文档', '2025-05-23.md');
    const jsonPath = path.join(__dirname, '..', 'data', '2025-05-23.json');
    
    // 备份原文件
    if (fs.existsSync(jsonPath)) {
        fs.copyFileSync(jsonPath, jsonPath + '.backup-complete-parse');
    }
    
    const content = fs.readFileSync(markdownPath, 'utf8');
    
    const jsonData = {
        date: '2025-05-23',
        dayOfWeek: '周五',
        title: 'AI日报 - 2025-05-23',
        description: '5月23日为AI编程交流群的开营预热与破冰日，两大群组气氛活跃，社群管理员及助教团队正式亮相。',
        sections: {
            '今日热点 TOP 3': {
                raw: '',
                parsed: [
                    {
                        title: 'AI编程交流群开营',
                        content: '5月23日为AI编程交流群的开营预热与破冰日，两大群组气氛活跃。社群管理员及助教团队正式亮相，并组织了破冰自我介绍活动，大量学员积极参与。',
                        source: null
                    },
                    {
                        title: 'Claude 4.0发布应用',
                        content: 'Claude 4.0已在Cursor中可用，Sonnet版本消耗积分较少（0.75x），有学员已开始用于全自动化产品流程测试。',
                        source: null
                    },
                    {
                        title: 'Dia浏览器成焦点',
                        content: 'Dia浏览器成为本日焦点工具，用于网站分析效率高，但对Mac M系列芯片有要求，大量学员求邀请码。',
                        source: null
                    }
                ]
            },
            '工具动态': {
                raw: '',
                parsed: [
                    {
                        type: 'tool',
                        name: 'Cursor + Claude 4.0',
                        description: 'Claude 4.0已在Cursor中可用，Sonnet版本消耗积分少（0.75x）',
                        usage: 'Super黄已开始使用Claude 4进行全自动化产品流程测试',
                        highlight: '学生优惠及年费渠道：通过闲鱼等平台获取优惠账号',
                        isUpdate: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Dia浏览器',
                        description: '成为本日焦点工具，用于网站分析高效',
                        usage: '需要Mac M系列芯片和较新macOS，可用海外EDU邮箱直接注册',
                        highlight: '大量学员互助分享邀请码，社群热度高',
                        isHot: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Fellou浏览器',
                        description: '新兴AI浏览器，Eliot、木白等学员分享了邀请码',
                        usage: '作为Dia浏览器的替代选择',
                        isNew: true,
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Yeka.ai',
                        description: '获取海外手机号及虚拟信用卡的渠道',
                        usage: '可用于注册Claude、OpenAI等海外服务',
                        highlight: '舒未读、超人Lee分享使用经验',
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Monica.im',
                        description: '官方AI工具的替代，支持支付宝',
                        usage: 'Moore助教推荐，无需海外支付方式',
                        source: null
                    },
                    {
                        type: 'tool',
                        name: '2233.ai',
                        description: 'Claude的镜像服务，支持支付宝',
                        usage: '无需海外卡和梯子，Moore助教推荐',
                        source: null
                    },
                    {
                        type: 'tool',
                        name: 'Bolt.new',
                        description: '前端原型生成工具',
                        usage: '免费Token消耗快，闲鱼有年费兑换码',
                        highlight: '部分学员考虑付费使用',
                        source: null
                    }
                ]
            },
            '实战经验': {
                raw: '',
                parsed: [
                    {
                        title: '自动化产品流程测试',
                        content: 'Super黄（沉迷AI编程）展示了使用Claude 4跑全自动化产品流程的截图（测试阶段）',
                        source: null
                    },
                    {
                        title: 'YouTube分析网站',
                        content: 'A梦(知牧)制作了YouTube分析网站（概念和初步成果），并与刘小排老师就其旧项目summarize.ing进行了交流',
                        source: null
                    },
                    {
                        title: '账号注册技巧',
                        content: 'Google账号：用Gmail App注册可跳过手机验证；X账号：用Apple ID成功注册；Claude账号：使用Yeka.ai、指纹浏览器+静态IP等方式',
                        source: null
                    }
                ]
            },
            '行业情报': {
                raw: '',
                parsed: [
                    {
                        title: 'Mac硬件讨论',
                        content: '因Dia浏览器等工具对M系列芯片Mac的需求，引发了Mac Mini M4、MacBook Air M1/M3/M4等型号的热烈讨论，推荐16G+内存配置',
                        source: null
                    },
                    {
                        title: 'API服务选择',
                        content: 'Claude API注册难度大、易封号成为共识，推荐使用镜像或在Cursor内调用。Ismaque.org被推荐作为API测试的低成本选择（约5-6折）',
                        source: null
                    }
                ]
            },
            '实用资源': {
                raw: '',
                parsed: [
                    {
                        title: 'Claude团队编程理念',
                        content: 'The Way of Code网站：https://wayofcode.com/',
                        source: '大铭🌱'
                    },
                    {
                        title: 'EDU邮箱申请',
                        content: '可自助申请EDU邮箱的大学链接（ASU、CSUSM、SFSU等），用于获取Dia浏览器邀请及其他教育优惠',
                        source: '🥷🏿 发呆'
                    },
                    {
                        title: '海外短信接码平台',
                        content: 'freephone.io - 用于接收海外短信验证码',
                        source: '小明助教'
                    },
                    {
                        title: 'GitHub使用指南',
                        content: '知识星球整理的GitHub使用完整指南',
                        source: '捏丹'
                    }
                ]
            },
            '价格情报站': {
                raw: '',
                parsed: [
                    {
                        title: 'Cursor优惠方案',
                        content: '学生优惠及年费问题，可通过闲鱼等渠道获取优惠账号',
                        source: null
                    },
                    {
                        title: 'Mac设备价格',
                        content: 'Mac Mini M4低价购买攻略，京东教育优惠、PDD等渠道',
                        source: '天辉'
                    },
                    {
                        title: 'API折扣',
                        content: 'Ismaque.org作为API测试的低成本选择，约5-6折',
                        source: 'Moore助教'
                    }
                ]
            },
            '热门问答': {
                raw: '',
                parsed: [
                    {
                        question: '如何注册海外服务账号？',
                        answer: 'Google账号建议用Gmail App注册可跳过手机验证；X账号可用Apple ID注册；Claude账号可使用Yeka.ai获取海外手机号，或通过指纹浏览器+静态IP注册',
                        source: null
                    },
                    {
                        question: 'Windows用户如何使用Dia浏览器？',
                        answer: 'Dia浏览器对Mac M系列芯片有要求，Windows用户暂无直接替代方案，可考虑使用Fellou浏览器或其他AI辅助工具',
                        source: null
                    },
                    {
                        question: '如何获取EDU邮箱？',
                        answer: '可通过ASU、CSUSM、SFSU等大学自助申请链接获取，或通过edumail.vip等付费渠道购买',
                        source: null
                    }
                ]
            },
            '风险提醒': {
                raw: '',
                parsed: [
                    {
                        title: '账号安全提醒',
                        content: 'Claude等海外服务易封号，需要使用纯净IP和对应地区的支付方式。建议使用镜像服务或在Cursor内调用，避免直接注册官方账号。科学上网节点的纯净度直接影响账号安全。',
                        type: 'warning',
                        source: null
                    },
                    {
                        title: '工具兼容性',
                        content: 'Dia浏览器等新工具对Mac M系列芯片有要求，Windows用户需寻找替代方案。购买硬件前请确认工具兼容性。',
                        type: 'info',
                        source: null
                    }
                ]
            }
        },
        summary: '5月23日AI编程交流群开营，Claude 4.0在Cursor中可用，Dia浏览器成为焦点工具',
        highlights: [
            '🔥 AI编程交流群正式开营',
            '🛠 Claude 4.0发布并集成Cursor',
            '💡 Dia浏览器成焦点工具'
        ]
    };
    
    // 保存文件
    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), 'utf8');
    console.log('✅ 2025-05-23 完整内容已更新');
    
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
parse20250523();