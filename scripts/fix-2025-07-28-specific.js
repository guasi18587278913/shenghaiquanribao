const fs = require('fs');
const path = require('path');

// 专门修复2025-07-28的热点数据
function fix2025_07_28() {
  const jsonPath = path.join(__dirname, '../data/2025-07-28.json');
  
  try {
    // 读取现有数据
    const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    
    // 修复今日热点部分
    data.sections['今日热点 TOP 3'] = {
      raw: `Q1: 智谱发布开源旗舰模型 GLM-4.5，性能直逼 Claude-4
核心内容：智谱深夜突发新一代旗舰模型GLM-4.5，并全面开源（MIT协议）。该模型在参数效率、性能和定价上均展现出强大竞争力。GLM-4.5以355B总参数（32B激活）在综合评测中登顶开源模型SOTA，并号称在部分场景中可平替Claude-4-Sonnet。为保证透明度，官方甚至公开了所有评测的题目和Agent轨迹，此举在行业内极为罕见，彰显了其技术自信。
关键数据：
模型：GLM-4.5 (355B参数) 和 GLM-4.5-Air (106B参数)。
训练数据：15万亿token通用数据 + 8万亿token领域数据。
定价：API调用价格低至输入**0.8元/百万tokens**，输出**2元/百万tokens**。
重要观点：
"海外疯狂涨价、国内疯狂开源。这个生态，也是挺有意思的。"
"为了保证透明度，还把测试题目和Agent轨迹全部公开了……这种透明度，在模型厂商里真的少见，非常牛逼且自信。"

Q2: Claude Code 实用性深入探讨：从API对接到Sub-agent构建
核心内容：社区围绕Claude Code的实际应用展开了热烈讨论。核心议题包括如何将其接入第三方服务（如Supabase、智谱API）以及如何通过构建Sub-agent提升开发效率。成员分享了从踩坑到解决问题的全过程，强调了阅读官方文档的重要性，并贡献了高质量的Code Review Agent提示词。
关键数据：一条export命令解决了困扰一天的API对接问题。
重要观点：
"遇事不决，看官方文档。以后每次遇到类似问题，就先默念3遍。"
"推荐每个同类任务，都建一个sub agent来做。"

Q3: AI产品出海第一步：美/英公司注册与支付渠道选择
核心内容：针对AI产品出海，群内讨论了注册美国公司与英国公司的利弊。结论是，面向全球化、追求快速接入主流支付渠道（Stripe, Mercury）的SaaS或数字产品，首选美国LLC。若重点服务英欧客户或寻求更低成本，可选择英国公司。
关键数据：英国公司注册成本约**1300元**，显著低于美国。
重要观点：
"大部分线上 SaaS / 课程 / 数字产品 ，开美国 LLC，Stripe、Mercury 秒接，出海收美元最快。有条件就都开。"`,
      parsed: []
    };
    
    // 写回文件
    fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), 'utf8');
    console.log('✅ 2025-07-28.json 热点数据修复完成！现在有3个热点。');
    
  } catch (error) {
    console.error('❌ 修复失败:', error.message);
  }
}

// 执行修复
fix2025_07_28();