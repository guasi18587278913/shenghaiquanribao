const fs = require('fs');
const path = require('path');

function fixResourcesAndPriceSection() {
  const filePath = path.join(__dirname, '..', 'data', '2025-07-25.json');
  
  // 备份原文件
  const backupPath = filePath + '.backup-resources-price-fix';
  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  fs.writeFileSync(backupPath, JSON.stringify(data, null, 2));
  console.log(`备份已创建: ${backupPath}`);
  
  // 修复实用资源板块
  if (data.sections && data.sections['实用资源']) {
    const resourcesSection = data.sections['实用资源'];
    
    // 设置raw内容
    resourcesSection.raw = `工具推荐
Clash Verge Rev - 稳定、跨平台的代理客户端 - 免费 - GitHub链接
traffic.cv - 网站流量查询 - 免费 - 官方网站
submitdirs.com - 产品目录批量提交 - 付费 - 官方网站
apicore.ai - "书虫"提供的聚合API服务 - 收费 - 官方网站

教程与文档
资源名称：Claude Code Sub-agents功能介绍及Kiro复现
简介：视频讲解了Sub-agents的原理和强大之处，并演示了如何用它复现Kiro工作流。
适合人群：AI应用开发者、Agent探索者。
获取链接：Bilibili 视频链接

资源名称：注册美国公司 + EIN + BOI全流程指南
简介：群友即将分享的经验帖，包含所有步骤的截图。
适合人群：计划出海、需要开设海外银行账户的独立开发者。
获取链接：待群内发布。`;
    
    // 设置parsed数组
    resourcesSection.parsed = [
      {
        type: "section",
        title: "工具推荐",
        items: [
          {
            name: "Clash Verge Rev",
            description: "稳定、跨平台的代理客户端",
            price: "免费",
            link: "GitHub链接",
            source: null
          },
          {
            name: "traffic.cv",
            description: "网站流量查询",
            price: "免费",
            link: "官方网站",
            source: null
          },
          {
            name: "submitdirs.com",
            description: "产品目录批量提交",
            price: "付费",
            link: "官方网站",
            source: null
          },
          {
            name: "apicore.ai",
            description: "\"书虫\"提供的聚合API服务",
            price: "收费",
            link: "官方网站",
            source: null
          }
        ]
      },
      {
        type: "section",
        title: "教程与文档",
        items: [
          {
            name: "Claude Code Sub-agents功能介绍及Kiro复现",
            description: "视频讲解了Sub-agents的原理和强大之处，并演示了如何用它复现Kiro工作流。",
            audience: "AI应用开发者、Agent探索者。",
            link: "Bilibili 视频链接",
            source: null
          },
          {
            name: "注册美国公司 + EIN + BOI全流程指南",
            description: "群友即将分享的经验帖，包含所有步骤的截图。",
            audience: "计划出海、需要开设海外银行账户的独立开发者。",
            link: "待群内发布。",
            source: null
          }
        ]
      }
    ];
    
    console.log('实用资源板块已修复');
  }
  
  // 修复价格情报站板块
  if (data.sections && data.sections['价格情报站']) {
    const priceSection = data.sections['价格情报站'];
    
    // 设置raw内容
    priceSection.raw = `工具/服务价格对比

ChatGPT Plus
官方价格：$20/月
第三方代充：淘宝等，价格浮动
礼品卡/其他渠道：支付宝切换地区买Apple礼品卡，在APP内购
注意事项：代充和成品号有封号风险，谨慎选择。

Claude Pro
官方价格：$20/月
第三方代充：淘宝等
礼品卡/其他渠道：注册海外公司后用公司卡支付
注意事项：香港地区无法使用。公司支付是最稳妥方式。

Gemini Advanced
官方价格：-
第三方代充：-
礼品卡/其他渠道：购买教育优惠年卡会员
注意事项：购买后可能遇到IP限制无法创建API Key。

注册美国公司
总花费：$154（公司注册+EIN+BOI）
年审维护费：约$85/年
推荐渠道：FirstBase等注册服务商
注意事项：可用于开设Mercury银行账户

Claude Code使用成本
重度用户日消耗：$150-$400
月度账单记录：高达$4000-$9000
节省技巧：使用 /model 命令强制切换至Opus
注意事项：避免系统自动降级到Sonnet`;
    
    // 设置parsed数组
    priceSection.parsed = [
      {
        type: "priceTable",
        items: [
          {
            product: "ChatGPT Plus",
            officialPrice: "$20/月",
            thirdParty: "淘宝等，价格浮动",
            otherChannel: "支付宝切换地区买Apple礼品卡，在APP内购",
            notes: "代充和成品号有封号风险，谨慎选择。",
            source: null
          },
          {
            product: "Claude Pro",
            officialPrice: "$20/月",
            thirdParty: "淘宝等",
            otherChannel: "注册海外公司后用公司卡支付",
            notes: "香港地区无法使用。公司支付是最稳妥方式。",
            source: null
          },
          {
            product: "Gemini Advanced",
            officialPrice: "-",
            thirdParty: "-",
            otherChannel: "购买教育优惠年卡会员",
            notes: "购买后可能遇到IP限制无法创建API Key。",
            source: null
          }
        ]
      },
      {
        type: "costAnalysis",
        items: [
          {
            item: "注册美国公司",
            totalCost: "$154（公司注册+EIN+BOI）",
            maintenance: "约$85/年",
            channel: "FirstBase等注册服务商",
            benefit: "可用于开设Mercury银行账户",
            source: null
          },
          {
            item: "Claude Code使用成本",
            dailyCost: "$150-$400（重度用户）",
            monthlyCost: "高达$4000-$9000",
            savingTips: "使用 /model 命令强制切换至Opus",
            notes: "避免系统自动降级到Sonnet",
            source: null
          }
        ]
      }
    ];
    
    console.log('价格情报站板块已修复');
  }
  
  // 保存修复后的文件
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log(`文件已更新: ${filePath}`);
  
  // 显示修复后的内容预览
  console.log('\n=== 修复后的实用资源板块 ===');
  console.log('工具推荐数量:', data.sections['实用资源'].parsed[0].items.length);
  console.log('教程文档数量:', data.sections['实用资源'].parsed[1].items.length);
  
  console.log('\n=== 修复后的价格情报站板块 ===');
  console.log('价格对比项目数量:', data.sections['价格情报站'].parsed[0].items.length);
  console.log('成本分析项目数量:', data.sections['价格情报站'].parsed[1].items.length);
}

// 执行修复
try {
  fixResourcesAndPriceSection();
  console.log('\n✅ 修复完成！');
} catch (error) {
  console.error('❌ 修复失败:', error);
  process.exit(1);
}