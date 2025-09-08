const fs = require('fs');
const path = require('path');

// Read the current JSON file
const jsonPath = path.join(__dirname, '..', 'data', '2025-07-24.json');
const jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

// Backup the original file
fs.writeFileSync(jsonPath + '.backup', JSON.stringify(jsonData, null, 2));

// Fix the incomplete practice section
jsonData.sections["实战经验"].parsed[0].cases[0].method = `数据源： 准备好初始关键词数据。
趋势分析： 利用Google Trends API分析关键词，筛选出有明显上涨趋势的词。
数据清洗： 过滤掉人名、体育赛事、地名等无商业价值的干扰项。
结果呈现： 将最终筛选出的高价值关键词自动化展示在网页上。`;

// Update practical resources section with proper structure
jsonData.sections["实用资源"] = {
  "raw": `- 工具推荐
工具名称: youware.com
用途: 发现全球独立开发者项目，寻找灵感
价格: 免费
获取方式: 邀请链接

工具名称: clash-verge-rev
用途: 替代ClashX Pro的稳定代理客户端
价格: 免费
获取方式: GitHub链接

工具名称: zread.ai
用途: AI读取并总结GitHub仓库代码
价格: Freemium
获取方式: 官网

工具名称: 魔塔社区
用途: 提供免费的Qwen3-Code使用额度
价格: 免费
获取方式: 微信公众号文章指引

工具名称: [深海圈]Feishu Doc
用途: 自动化关键词发现工作流详解
价格: 免费
获取方式: 飞书文档

- 教程与文档
《这才是 Claude Code 的正确用法...》
简介： 由"春秋Daneel"分享，讲解有效使用AI编程的思维框架，旨在节约成本、提升效率。
获取链接： 微信文章

《我暂时不推荐你使用Qwen3-Coder》
简介： 由"刘小排r"撰写，分析了当前使用Qwen3-Coder可能遇到的问题。
获取链接： 微信文章

Claude Code Spec Workflow
简介： GitHub仓库，提供一套用于处理复杂编程任务的结构化工作流。
获取链接： GitHub仓库`,
  "parsed": [
    {
      "type": "section",
      "title": "工具推荐",
      "tools": [
        {
          "name": "youware.com",
          "purpose": "发现全球独立开发者项目，寻找灵感",
          "price": "免费",
          "access": "邀请链接"
        },
        {
          "name": "clash-verge-rev",
          "purpose": "替代ClashX Pro的稳定代理客户端",
          "price": "免费",
          "access": "GitHub链接"
        },
        {
          "name": "zread.ai",
          "purpose": "AI读取并总结GitHub仓库代码",
          "price": "Freemium",
          "access": "官网"
        },
        {
          "name": "魔塔社区",
          "purpose": "提供免费的Qwen3-Code使用额度",
          "price": "免费",
          "access": "微信公众号文章指引"
        },
        {
          "name": "[深海圈]Feishu Doc",
          "purpose": "自动化关键词发现工作流详解",
          "price": "免费",
          "access": "飞书文档"
        }
      ]
    },
    {
      "type": "section",
      "title": "教程与文档",
      "resources": [
        {
          "name": "《这才是 Claude Code 的正确用法...》",
          "description": "由\"春秋Daneel\"分享，讲解有效使用AI编程的思维框架，旨在节约成本、提升效率。",
          "link": "微信文章"
        },
        {
          "name": "《我暂时不推荐你使用Qwen3-Coder》",
          "description": "由\"刘小排r\"撰写，分析了当前使用Qwen3-Coder可能遇到的问题。",
          "link": "微信文章"
        },
        {
          "name": "Claude Code Spec Workflow",
          "description": "GitHub仓库，提供一套用于处理复杂编程任务的结构化工作流。",
          "link": "GitHub仓库"
        }
      ]
    }
  ]
};

// Add pricing information section
jsonData.sections["价格情报站"] = {
  "raw": `- 工具/服务价格对比
产品/服务: Claude Pro
尼日利亚区 (NGN): 14,900 NGN/月
折合美元 (参考): ~$10-12/月
注意事项: 价格已包含税。选择免税区地址可降低成本。

产品/服务: ChatGPT Plus
尼日利亚区 (NGN): 9,900 NGN/月
折合美元 (参考): ~$6-8/月
注意事项: 同上。

产品/服务: Claude $100 Plan
尼日利亚区 (NGN): 100,000 NGN
折合美元 (参考): --
注意事项: --

注：尼日利亚区Claude订阅价格明显高于ChatGPT Plus。`,
  "parsed": [
    {
      "product": "Claude Pro",
      "region": "尼日利亚区 (NGN)",
      "price": "14,900 NGN/月",
      "usdEquivalent": "~$10-12/月",
      "notes": "价格已包含税。选择免税区地址可降低成本。"
    },
    {
      "product": "ChatGPT Plus",
      "region": "尼日利亚区 (NGN)",
      "price": "9,900 NGN/月",
      "usdEquivalent": "~$6-8/月",
      "notes": "同上。"
    },
    {
      "product": "Claude $100 Plan",
      "region": "尼日利亚区 (NGN)",
      "price": "100,000 NGN",
      "usdEquivalent": "--",
      "notes": "--"
    }
  ]
};

// Add Q&A section
jsonData.sections["热门问答"] = {
  "raw": `Q1: 我在做一个新产品，是自己手动做SEO和外链，还是直接购买付费服务（如startories.com）？
问题描述： 有服务商报价$99提交60个目录，或$249/月写10篇SEO文章，这种服务靠谱吗？
最佳答案： 建议新手先自己动手做。
积累经验： 亲手操作可以让你积累宝贵的行业认知和实战经验，了解哪些渠道有效，哪些是坑。
明确需求： 在不确定用户需求和产品方向的早期，付费SEO可能无法精准发力。
成本控制： 早期可以花时间省钱，将资金用在更关键的产品开发上。
甄别服务： 在了解基础知识后，再评估付费服务。可以要求服务商提供案例，反向学习其操作手法，并警惕"黑帽SEO"风险。`,
  "parsed": [
    {
      "question": "我在做一个新产品，是自己手动做SEO和外链，还是直接购买付费服务（如startories.com）？",
      "description": "有服务商报价$99提交60个目录，或$249/月写10篇SEO文章，这种服务靠谱吗？",
      "answer": "建议新手先自己动手做。\n积累经验： 亲手操作可以让你积累宝贵的行业认知和实战经验，了解哪些渠道有效，哪些是坑。\n明确需求： 在不确定用户需求和产品方向的早期，付费SEO可能无法精准发力。\n成本控制： 早期可以花时间省钱，将资金用在更关键的产品开发上。\n甄别服务： 在了解基础知识后，再评估付费服务。可以要求服务商提供案例，反向学习其操作手法，并警惕\"黑帽SEO\"风险。",
      "source": null
    }
  ]
};

// Add important time node section
jsonData.sections["重要时间节点"] = {
  "raw": `事件： 真格基金与蚂蚁开源组织在上海举办线下活动。
准备事项： 对AI开源项目和投资感兴趣的圈友可关注报名信息。`,
  "parsed": [
    {
      "event": "真格基金与蚂蚁开源组织在上海举办线下活动",
      "preparation": "对AI开源项目和投资感兴趣的圈友可关注报名信息",
      "source": null
    }
  ]
};

// Add today's golden quote
jsonData.sections["今日金句"] = {
  "raw": `\"建议在用ClaudeCode和Gemini-cli最好是把mv , rm 这些高危命令改成自己手动确认，不要放行让他自动执行。\"`,
  "parsed": [
    {
      "quote": "建议在用ClaudeCode和Gemini-cli最好是把mv , rm 这些高危命令改成自己手动确认，不要放行让他自动执行。",
      "author": null,
      "source": null
    }
  ]
};

// Update industry intelligence section with proper structure
jsonData.sections["行业情报"] = {
  "raw": `- 大公司动态
OpenAI: 正式将AI能力从"对话"扩展到"操作"，其Agent模式可能成为未来AI应用的标配，对所有自动化工具（如RPA）构成潜在竞争。
Tencent: 推出自研AI IDE，显示其在开发者工具生态上的布局决心，未来可能与微信小程序开发深度整合，形成生态优势。
Anthropic/Google: 多个AI服务在当天出现过载或宕机情况，反映出当前AI基础设施仍面临巨大压力，服务稳定性是一大挑战。`,
  "parsed": [
    {
      "type": "section",
      "title": "大公司动态",
      "items": [
        {
          "company": "OpenAI",
          "update": "正式将AI能力从\"对话\"扩展到\"操作\"，其Agent模式可能成为未来AI应用的标配，对所有自动化工具（如RPA）构成潜在竞争。"
        },
        {
          "company": "Tencent",
          "update": "推出自研AI IDE，显示其在开发者工具生态上的布局决心，未来可能与微信小程序开发深度整合，形成生态优势。"
        },
        {
          "company": "Anthropic/Google",
          "update": "多个AI服务在当天出现过载或宕机情况，反映出当前AI基础设施仍面临巨大压力，服务稳定性是一大挑战。"
        }
      ]
    }
  ]
};

// Save the updated JSON file
fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2));

console.log('✅ Successfully updated 2025-07-24.json with missing content');
console.log('📋 Added sections:');
console.log('  - 实用资源 (工具推荐 & 教程与文档)');
console.log('  - 价格情报站');
console.log('  - 热门问答');
console.log('  - 重要时间节点');
console.log('  - 今日金句');
console.log('  - 行业情报 (updated structure)');
console.log('  - 实战经验 (fixed method field)');
console.log('\n💾 Backup saved as 2025-07-24.json.backup');