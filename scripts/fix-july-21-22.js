const fs = require('fs');
const path = require('path');

// 修复7月21日和22日的数据结构
function fixJulyData() {
    const dates = ['2025-07-21', '2025-07-22'];
    
    dates.forEach(dateStr => {
        const filePath = path.join(__dirname, '..', 'data', `${dateStr}.json`);
        
        console.log(`\n📄 处理 ${dateStr}...`);
        
        // 读取文件
        const content = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(content);
        
        // 备份原文件
        const backupPath = filePath + '.backup-july-fix';
        if (!fs.existsSync(backupPath)) {
            fs.copyFileSync(filePath, backupPath);
        }
        
        // 创建新的sections结构
        const newSections = {
            '今日热点 TOP 3': { raw: '', parsed: [] },
            '工具动态': { raw: '', parsed: [] },
            '实战经验': { raw: '', parsed: [] },
            '行业情报': { raw: '', parsed: [] },
            '实用资源': { raw: '', parsed: [] },
            '价格情报站': { raw: '', parsed: [] },
            '热门问答': { raw: '', parsed: [] },
            '风险提醒': { raw: '', parsed: [] }
        };
        
        // 从原有的"今日要点"提取内容
        const oldSections = data.sections || {};
        const highlights = oldSections['今日要点'] || {};
        const highlightsRaw = highlights.raw || '';
        
        if (dateStr === '2025-07-21') {
            // 7月21日的内容分配
            
            // 今日热点 TOP 3
            newSections['今日热点 TOP 3'].raw = highlightsRaw;
            newSections['今日热点 TOP 3'].parsed = [
                {
                    title: 'Claude API大面积拥堵',
                    content: '下午4-6点高峰期频繁返回529 Overloaded错误，问题主要集中在Claude 3.5 Sonnet模型，影响所有接入Claude API的下游应用。',
                    source: null
                },
                {
                    title: 'AI编程助理工具对比',
                    content: 'Cursor因精准的行级代码操作能力仍受青睐，但额度限制严格。Kiro被视为有力竞争者，但免费版稳定性存疑。Trae 2.0因功能与Kiro高度相似被指"抄袭"。',
                    source: null
                },
                {
                    title: '英国公司注册实战',
                    content: '通过淘宝代理服务1天内完成注册，成本约1200元。次年维护费用（年审+地址托管）约1259元，为AI开发者提供极具性价比的海外主体解决方案。',
                    source: null
                }
            ];
            
            // 工具动态
            if (oldSections['工具动态']) {
                newSections['工具动态'] = oldSections['工具动态'];
            } else {
                newSections['工具动态'].raw = 'Cursor、Kiro、Trae 2.0等AI编程工具对比讨论';
                newSections['工具动态'].parsed = [{
                    type: 'topic',
                    title: 'AI编程工具动态',
                    items: [
                        'Cursor额度限制严格，但行级代码操作能力强',
                        'Kiro免费版存在稳定性问题',
                        'Trae 2.0被指与Kiro功能高度相似'
                    ],
                    source: null
                }];
            }
            
            // 实战经验
            if (oldSections['实战经验']) {
                newSections['实战经验'] = oldSections['实战经验'];
            } else {
                newSections['实战经验'].raw = '英国公司注册实战经验分享';
                newSections['实战经验'].parsed = [{
                    title: '1天完成英国公司注册',
                    content: '通过淘宝代理服务快速完成注册，总成本约1200元，包含公司注册、地址托管等服务。',
                    source: null
                }];
            }
            
            // 价格情报站
            if (oldSections['价格情报站']) {
                newSections['价格情报站'] = oldSections['价格情报站'];
            } else {
                newSections['价格情报站'].raw = '英国公司注册及维护成本';
                newSections['价格情报站'].parsed = [{
                    title: '英国公司成本',
                    content: '注册成本：约1200元（通过淘宝代理）\n年度维护：约1259元（年审+地址托管）',
                    source: null
                }];
            }
            
        } else if (dateStr === '2025-07-22') {
            // 7月22日的内容分配
            
            // 今日热点 TOP 3
            newSections['今日热点 TOP 3'].raw = highlightsRaw;
            newSections['今日热点 TOP 3'].parsed = [
                {
                    title: 'Cursor vs Claude Code大辩论',
                    content: 'Cursor近期频繁崩溃、断网，处理大段日志时性能不佳。Claude Code代码能力更强，但存在吞消息、无自定义规则等问题。开发者正在大规模迁移。',
                    source: null
                },
                {
                    title: 'Claude Code计费迷局',
                    content: '官方渠道每月20美元，需要海外信用卡。淘宝等第三方渠道按量付费，价格昂贵（一晚消耗50元人民币）。虚拟信用卡和API中转站伴随封号风险。',
                    source: null
                },
                {
                    title: 'AI开发工具井喷',
                    content: '腾讯发布首款全栈AI IDE（copilot.tencent.com），对标Cursor。zread.ai、claudecodeui.siteboon.ai、Kiro等新工具涌现。',
                    source: null
                }
            ];
            
            // 工具动态
            if (oldSections['工具动态']) {
                newSections['工具动态'] = oldSections['工具动态'];
            } else {
                newSections['工具动态'].raw = 'AI开发工具新动态';
                newSections['工具动态'].parsed = [{
                    type: 'topic',
                    title: '新工具发布',
                    items: [
                        '腾讯发布全栈AI IDE，对标Cursor',
                        'zread.ai - 新的AI阅读工具',
                        'claudecodeui.siteboon.ai - Claude Code UI界面',
                        'Kiro等新工具持续涌现'
                    ],
                    source: null
                }];
            }
            
            // 价格情报站
            if (oldSections['价格情报站']) {
                newSections['价格情报站'] = oldSections['价格情报站'];
            } else {
                newSections['价格情报站'].raw = 'Claude Code支付方案对比';
                newSections['价格情报站'].parsed = [{
                    title: 'Claude Code订阅方案',
                    content: '官方订阅：$20/月（需海外信用卡）\n第三方按量：约50元人民币/晚（淘宝渠道）\n风险提示：虚拟卡有封号风险',
                    source: null
                }];
            }
        }
        
        // 保留其他原有板块内容
        Object.keys(oldSections).forEach(key => {
            if (key !== '今日要点' && key !== 'AI日报 - 2025年7月21日' && key !== 'AI日报 - 2025年7月22日') {
                if (newSections[key] && (!newSections[key].parsed || newSections[key].parsed.length === 0)) {
                    newSections[key] = oldSections[key];
                }
            }
        });
        
        // 更新数据
        data.sections = newSections;
        
        // 添加缺失的dayOfWeek
        if (!data.dayOfWeek) {
            const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
            const date = new Date(dateStr);
            data.dayOfWeek = days[date.getDay()];
        }
        
        // 添加summary和highlights
        if (!data.summary) {
            if (dateStr === '2025-07-21') {
                data.summary = 'Claude API大面积拥堵 | AI编程助理工具对比 | 英国公司注册实战分享';
                data.highlights = [
                    '🚨 Claude API 529错误频发',
                    '🛠 Cursor vs Kiro工具对比',
                    '🌍 英国公司1天注册完成'
                ];
            } else {
                data.summary = 'Cursor vs Claude Code大辩论 | Claude Code计费方案对比 | 腾讯发布全栈AI IDE';
                data.highlights = [
                    '🔄 开发者从Cursor迁移到Claude Code',
                    '💰 Claude Code订阅方案对比',
                    '🚀 腾讯AI IDE发布'
                ];
            }
        }
        
        // 保存修复后的文件
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
        
        // 统计
        let filledSections = 0;
        for (const section of Object.values(newSections)) {
            if (section.parsed && section.parsed.length > 0) {
                filledSections++;
            }
        }
        
        console.log(`✅ ${dateStr} 修复完成！`);
        console.log(`   - 填充了 ${filledSections}/8 个板块`);
    });
    
    console.log('\n✨ 7月21-22日数据修复完成！');
}

// 执行修复
fixJulyData();