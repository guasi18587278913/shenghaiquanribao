const fs = require('fs');

console.log('修复2025-06-10.json缺失的板块内容...');

// 读取数据
const filePath = 'data/2025-06-10.json';
const rawData = JSON.parse(fs.readFileSync(filePath, 'utf8'));

// 创建备份
fs.writeFileSync(filePath + '.backup', JSON.stringify(rawData, null, 2));
console.log('✓ 已创建备份文件');

// 1. 从今日要点提取热门话题
const hotTopics = [];
const todayPoints = rawData.sections['📌 今日要点'];

if (todayPoints && todayPoints.parsed) {
  todayPoints.parsed.forEach((item, index) => {
    if (item.text && item.text.includes('**') && item.text.includes('**：')) {
      const match = item.text.match(/\*\*(.*?)\*\*：(.*)/);
      if (match) {
        const title = match[1];
        const content = match[2];
        
        hotTopics.push({
          type: "paragraph",
          text: `话题：${title}`,
        });
        hotTopics.push({
          type: "paragraph", 
          text: `核心：${content}`,
        });
        hotTopics.push({
          type: "paragraph",
          text: `来源：[深海圈]海外AI产品`,
        });
      }
    }
  });
}

// 更新热门话题数据
rawData.sections['🔥 热门话题'].raw = `1. 话题：Stripe (Creem) 支付接入难题
核心：交流1群和交流2群均有学员在接入Creem支付时遇到困难，问题包括账号申请成功后仍被要求修改，支付回调接口报500错误等。助教和群友建议需要仔细查看开发控制台日志和Creem后台webhook日志来排查。
来源：[深海圈]海外AI产品

2. 话题：Google AdSense成功经验
核心：交流2群一位学员分享了他的原创H5游戏网站成功通过Google AdSense审核的经验。他提到，在初次被拒后，通过学习良辰美助教的公众号文章，持续优化SEO，重构落地页，新增博客栏目和开发新内容，最终获得了通过。
来源：[深海圈]海外AI产品

3. 话题：订阅与积分制定价策略
核心：学员提出用户重复订阅同一套餐时如何处理积分的问题，群友们给出了多种可行方案，包括不允许重复订阅、按天数折算补差价、将套餐与积分分离等。
来源：[深海圈]海外AI产品

4. 话题：国内vs海外市场策略
核心：刘小排和Moore助教明确指出，国内市场必须接入微信和支付宝，使用海外服务器和AI模型服务国内用户存在被封禁和违反数据安全法的重大法律风险。
来源：[深海圈]海外AI产品`;

rawData.sections['🔥 热门话题'].parsed = [
  { type: "list", prefix: "1.", text: "话题：Stripe (Creem) 支付接入难题" },
  { type: "list", prefix: "-", text: "核心：交流1群和交流2群均有学员在接入Creem支付时遇到困难，问题包括账号申请成功后仍被要求修改，支付回调接口报500错误等。助教和群友建议需要仔细查看开发控制台日志和Creem后台webhook日志来排查。" },
  { type: "list", prefix: "-", text: "来源：[深海圈]海外AI产品" },
  { type: "list", prefix: "2.", text: "话题：Google AdSense成功经验" },
  { type: "list", prefix: "-", text: "核心：交流2群一位学员分享了他的原创H5游戏网站成功通过Google AdSense审核的经验。他提到，在初次被拒后，通过学习良辰美助教的公众号文章，持续优化SEO，重构落地页，新增博客栏目和开发新内容，最终获得了通过。" },
  { type: "list", prefix: "-", text: "来源：[深海圈]海外AI产品" },
  { type: "list", prefix: "3.", text: "话题：订阅与积分制定价策略" },
  { type: "list", prefix: "-", text: "核心：学员提出用户重复订阅同一套餐时如何处理积分的问题，群友们给出了多种可行方案，包括不允许重复订阅、按天数折算补差价、将套餐与积分分离等。" },
  { type: "list", prefix: "-", text: "来源：[深海圈]海外AI产品" },
  { type: "list", prefix: "4.", text: "话题：国内vs海外市场策略" },
  { type: "list", prefix: "-", text: "核心：刘小排和Moore助教明确指出，国内市场必须接入微信和支付宝，使用海外服务器和AI模型服务国内用户存在被封禁和违反数据安全法的重大法律风险。" },
  { type: "list", prefix: "-", text: "来源：[深海圈]海外AI产品" }
];

// 2. 从工具情报提取行业动态
rawData.sections['📊 行业动态'].raw = `新产品：Tripo3D推出专业版优惠活动，通过优惠码TRIPOSTUDIO526可以1美元购买原价19.9美元的专业版月度会员，支持支付宝付款 | 来源：[深海圈]海外AI产品 -交流2群

平台动态：深海圈两个禁言群发布第四阶段每日任务，重点是补齐开发硬实力，要求学员掌握Terminal终端基础操作 | 来源：[深海圈]海外AI产品

工具更新：新增Cursor规则库GitHub仓库，收集了大量优秀的Cursor Rules，有助于规范开发流程和减少问题 | 来源：[深海圈]海外AI产品 -交流1群`;

rawData.sections['📊 行业动态'].parsed = [
  {
    type: "list",
    prefix: "-",
    text: "新产品：Tripo3D推出专业版优惠活动，通过优惠码TRIPOSTUDIO526可以1美元购买原价19.9美元的专业版月度会员，支持支付宝付款",
    source: {
      group: "深海圈]海外AI产品",
      author: "交流2群"
    }
  },
  {
    type: "list", 
    prefix: "-",
    text: "平台动态：深海圈两个禁言群发布第四阶段每日任务，重点是补齐开发硬实力，要求学员掌握Terminal终端基础操作",
    source: {
      group: "深海圈]海外AI产品",
      author: null
    }
  },
  {
    type: "list",
    prefix: "-", 
    text: "工具更新：新增Cursor规则库GitHub仓库，收集了大量优秀的Cursor Rules，有助于规范开发流程和减少问题",
    source: {
      group: "深海圈]海外AI产品",
      author: "交流1群"
    }
  }
];

// 3. 基于实战干货生成问答精选
rawData.sections['💬 问答精选'].raw = `Q：接入Stripe (Creem)支付时遇到回调接口报500错误怎么解决？ - [学员@深海圈]
A：需要仔细查看开发控制台日志和Creem后台webhook日志来排查具体原因。常见问题包括账号申请成功后仍被要求修改配置等。建议按照星球内的Creem申请流程详细教程操作。 - [助教@深海圈]

Q：用户重复订阅同一套餐时如何处理积分？ - [学员@深海圈]
A：有多种解决方案：方案一是不允许重复订阅，引导升级或购买积分包；方案二是参考ChatGPT按天数折算补差价；方案三是将套餐功能与积分使用分离，允许重复购买积分但不允许同级套餐重复购买。 - [群友@深海圈]

Q：如果产品主要面向国内用户，能否使用海外部署和收款模式？ - [学员@深海圈]  
A：不建议。国内市场必须接入微信和支付宝，否则付费转化率极低。使用海外服务器和AI模型服务国内用户存在被封禁和违反数据安全法等重大法律风险。建议挖掘海外需求，走海外部署收款路径更安全。 - [刘小排、Moore助教@深海圈]`;

rawData.sections['💬 问答精选'].parsed = [
  {
    type: "paragraph",
    text: "Q：接入Stripe (Creem)支付时遇到回调接口报500错误怎么解决？ - [学员@深海圈]"
  },
  {
    type: "paragraph", 
    text: "A：需要仔细查看开发控制台日志和Creem后台webhook日志来排查具体原因。常见问题包括账号申请成功后仍被要求修改配置等。建议按照星球内的Creem申请流程详细教程操作。 - [助教@深海圈]"
  },
  {
    type: "paragraph",
    text: "Q：用户重复订阅同一套餐时如何处理积分？ - [学员@深海圈]"
  },
  {
    type: "paragraph",
    text: "A：有多种解决方案：方案一是不允许重复订阅，引导升级或购买积分包；方案二是参考ChatGPT按天数折算补差价；方案三是将套餐功能与积分使用分离，允许重复购买积分但不允许同级套餐重复购买。 - [群友@深海圈]"
  },
  {
    type: "paragraph", 
    text: "Q：如果产品主要面向国内用户，能否使用海外部署和收款模式？ - [学员@深海圈]"
  },
  {
    type: "paragraph",
    text: "A：不建议。国内市场必须接入微信和支付宝，否则付费转化率极低。使用海外服务器和AI模型服务国内用户存在被封禁和违反数据安全法等重大法律风险。建议挖掘海外需求，走海外部署收款路径更安全。 - [刘小排、Moore助教@深海圈]"
  }
];

// 保存修复后的文件
fs.writeFileSync(filePath, JSON.stringify(rawData, null, 2));

console.log('\n========== 修复完成 ==========');
console.log('✅ 热门话题: 已添加4个话题');
console.log('✅ 行业动态: 已添加3个动态');  
console.log('✅ 问答精选: 已添加3个问答');
console.log('\n文件已保存，请刷新网页查看效果！');