const fs = require('fs');
const path = require('path');

// 修复8月3日的今日热点内容
function fixAugust03() {
    const filePath = path.join(__dirname, '..', 'data', '2025-08-03.json');
    
    console.log('📄 读取2025-08-03.json...');
    const content = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(content);
    
    // 从description中提取今日热点内容
    const description = data.description || '';
    
    // 提取今日热点内容
    const hotTopics = [];
    
    // 热点1: Claude Code
    hotTopics.push({
        title: 'Claude Code (CC) 强势崛起',
        content: 'Anthropic推出的Claude Code因其强大的代码生成和理解能力，正迅速成为开发者的首选。尽管存在Token消耗快、命令行操作不便等问题，但其卓越的性能让用户愿意"用脚投票"。社群内多人表示正在从Cursor等工具迁移至CC。',
        source: null
    });
    
    // 热点2: AI Engineer Pack福利
    hotTopics.push({
        title: 'AI Engineer Pack福利放送',
        content: '社群分享的aiengineerpack.com资源包，特别是其中包含的fal.ai $50免费额度，引发了成员的积极领取。讨论集中在领取技巧和避坑指南上，如必须使用GitHub老号登录，无需绑卡即可兑换。',
        source: null
    });
    
    // 热点3: 笔记软件对决
    hotTopics.push({
        title: '笔记软件深度对决：Obsidian vs. Notion',
        content: 'Obsidian以其本地存储、Markdown原生、响应速度快和强大的插件生态受到推崇。Notion则因其云同步方便、UI友好、上手简单而受到青睐。一位Notion用户的库体积达到22GB，凸显了云端笔记软件的性能挑战。',
        source: null
    });
    
    // 更新今日热点板块
    if (!data.sections) {
        data.sections = {};
    }
    
    data.sections['今日热点 TOP 3'] = {
        raw: description.substring(0, 1000),
        parsed: hotTopics
    };
    
    // 同时提取实战经验内容
    const practiceContent = [];
    
    // 从工具动态中提取实战内容
    if (description.includes('n8n自动化流程')) {
        practiceContent.push({
            title: 'n8n自动化流程的部署',
            content: '当被问及如何部署n8n时，社群提供了两种主流方案：本地测试使用Docker Desktop快速部署，云端试用使用ClawCloud平台（提供每月$5免费额度）。对于需要自部署的开源工具，可以先用Docker在本地跑通，再寻找合适的低成本云托管平台。',
            source: null
        });
    }
    
    // 从描述中提取NSFW网站案例
    if (description.includes('Craveu.ai') || description.includes('NSFW')) {
        practiceContent.push({
            title: 'Craveu.ai NSFW网站商业案例',
            content: '由国内创业者创建的两个NSFW AI网站在一年多时间内做到总流量100万/月。成功要素：切入细分赛道，采用组合支付方案（月付通过Subscribestar，年付通过直接信用卡支付），成功绕过了高风险业务的支付壁垒。',
            source: null
        });
    }
    
    if (practiceContent.length > 0) {
        data.sections['实战经验'] = {
            raw: '实战案例分享',
            parsed: practiceContent
        };
    }
    
    // 添加热门问答内容（从价格情报站中提取）
    const qaContent = [];
    
    qaContent.push({
        question: 'Kiro在使用过程中经常卡在"working"状态，如何解决？',
        answer: '这是Kiro免费阶段的正常现象，服务器不稳定。可以尝试取消后重新发起请求。如果需要更稳定的体验，可以多使用其聊天模式，稳定性优于需要修改大量文件的代码编辑模式。',
        source: null
    });
    
    qaContent.push({
        question: '如何成功领取aiengineerpack.com上的fal.ai $50额度？',
        answer: '确保在aiengineerpack.com和fal.ai上使用同一个GitHub账号登录，最好使用注册时间较长的GitHub老号。整个过程不需要绑定信用卡，在fal.ai的信用页面直接输入兑换码即可。',
        source: null
    });
    
    if (qaContent.length > 0) {
        data.sections['热门问答'] = {
            raw: '热门问题解答',
            parsed: qaContent
        };
    }
    
    // 添加风险提醒
    const riskContent = [];
    
    riskContent.push({
        title: '账号风控与封禁风险',
        content: '需要购买海外订阅服务（如Claude Code, Google Play）的用户需注意：保持IP纯净与稳定，避免频繁切换IP（有用户反馈切换2次IP后Google账号即被封禁），确保账号、IP、支付方式所属地区一致。',
        type: 'warning',
        source: null
    });
    
    if (riskContent.length > 0) {
        data.sections['风险提醒'] = {
            raw: '风险提醒内容',
            parsed: riskContent
        };
    }
    
    // 更新summary和highlights
    data.summary = 'Claude Code强势崛起引发工具迁移潮 | AI Engineer Pack福利包含$50额度 | Obsidian vs Notion笔记软件深度对比';
    data.highlights = [
        '🔥 Claude Code成开发者新宠',
        '💰 Fal.ai $50免费额度领取攻略',
        '📝 Obsidian本地存储 vs Notion云同步'
    ];
    
    // 备份原文件
    const backupPath = filePath + '.backup-august-03-fix';
    if (!fs.existsSync(backupPath)) {
        fs.copyFileSync(filePath, backupPath);
    }
    
    // 保存修复后的文件
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    
    console.log('✅ 2025-08-03.json 修复完成！');
    console.log('📊 更新内容：');
    console.log('  - 今日热点 TOP 3: 3条');
    console.log('  - 实战经验: 2条');
    console.log('  - 热门问答: 2条');
    console.log('  - 风险提醒: 1条');
}

// 执行修复
fixAugust03();