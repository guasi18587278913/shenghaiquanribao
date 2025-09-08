const fs = require('fs');
const path = require('path');

/**
 * 专门修复7月25日行业情报的结构化数据
 */

// 读取文件
const filePath = path.join(process.cwd(), 'data', '2025-07-25.json');
const content = fs.readFileSync(filePath, 'utf8');
const data = JSON.parse(content);

// 备份原文件
const backupPath = filePath.replace('.json', '.json.backup-industry-structure');
fs.copyFileSync(filePath, backupPath);
console.log(`✅ 备份已创建: ${path.basename(backupPath)}`);

// 从原始内容中提取干净的数据
const rawContent = data.sections['行业情报'].raw;

// 移除所有markdown加粗标记
const cleanContent = rawContent.replace(/\*\*(.*?)\*\*/g, '$1');

// 正确的行业情报结构
const industryData = {
  companies: [
    {
      company: 'Claude Code',
      news: '重磅更新"子智能体(Sub agents)"功能，允许开发者创建具有独立上下文和工作流的子任务智能体。这一更新极大地增强了任务的模块化和专业化处理能力，可以轻松复现类似Kiro的复杂工作流，标志着"规范驱动开发"进入新阶段。B站相关介绍视频播放量迅速达到800+。',
      action: 'product_update',
      source: null
    },
    {
      company: 'Anthropic',
      news: '发布"Sub agents"功能，标志着其在AI代码生成和Agent能力上迈出重要一步，直接对标甚至可能超越Cursor等竞品在复杂任务处理上的能力。',
      action: 'feature_release',
      source: null
    },
    {
      company: 'OpenAI',
      news: '近期界面UI调整，引入"研究和搜索模式"并压缩思考过程显示，部分用户反馈模型回答质量下降，不如GPT-4o。',
      action: 'ui_update',
      source: null
    }
  ],
  products: [
    {
      name: 'Clash Verge Rev',
      description: '稳定的代理工具，持续维护、跨平台支持（Mac/Windows/Ubuntu）、协议优化好、性能稳定。成为解决网络访问问题的首选工具。',
      source: null
    },
    {
      name: 'Traffic.cv',
      description: '由AITDK作者开发的独立流量查询网站，支持单个/批量域名查询、多后缀查询、关键词查询等。数据源为Similarweb。',
      source: null
    },
    {
      name: 'Mercury银行',
      description: '美国商业银行账户服务，对地址验证要求较高（需水电账单等证明文件），被认为是比Wise更稳定可靠的商业收款方案。',
      source: null
    }
  ],
  revenue: [
    {
      item: 'Claude Code使用成本',
      data: '重度用户日消耗$150-$400，月度账单记录高达$4000-$9000',
      source: null
    },
    {
      item: '注册美国公司成本',
      data: '总花费$154完成注册（包括公司注册、EIN申请和BOI文件提交），后续年审维护费约$85/年',
      source: null
    }
  ]
};

// 更新数据
data.sections['行业情报'] = {
  raw: cleanContent,
  parsed: industryData
};

// 写回文件
fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');

console.log('✅ 2025-07-25.json 行业情报结构已优化！');
console.log('\n📊 数据统计:');
console.log(`   - 公司动态: ${industryData.companies.length} 条`);
console.log(`   - 产品发布: ${industryData.products.length} 条`);
console.log(`   - 收入数据: ${industryData.revenue.length} 条`);