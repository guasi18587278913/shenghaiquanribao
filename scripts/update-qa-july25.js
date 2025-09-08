const fs = require('fs');
const path = require('path');

// 读取文件
const filePath = path.join(process.cwd(), 'data', '2025-07-25.json');
const content = fs.readFileSync(filePath, 'utf8');
const data = JSON.parse(content);

// 更新热门问答
const qaContent = {
  raw: `Q1: 没有海外信用卡，如何稳定订阅ChatGPT、Claude等服务？
问题描述：用户的订阅即将到期，但缺乏海外支付渠道，担心服务中断。
最佳答案：
短期方案（ChatGPT）：在iOS设备上，将支付宝地区切换到美国（如旧金山），购买Apple礼品卡充值到App Store，然后在ChatGPT App内通过内购订阅。
通用方案（代充）：在淘宝等平台寻找可靠的代充服务商，注意选择信誉好、承诺封号包退的商家。
长期稳定方案：参照群内经验，注册一家美国或英国公司，申请实体/虚拟信用卡，或开通Mercury等银行账户，从根本上解决支付问题。
补充说明：直接购买成品号风险最高，不推荐。各类"野卡"（虚拟信用卡）近期被大规模封禁，稳定性差。

Q2: 为什么我的Cursor/Claude Code等工具时好时坏，经常报错？
问题描述：用户在使用AI编程工具时，频繁遇到网络错误、DNS问题或模型不可用。
最佳答案：99%的原因是网络代理问题。首先，确保代理服务本身稳定。其次，使用可靠的代理客户端，如Clash Verge Rev，并尝试开启TUN模式，这能更好地接管系统网络流量，减少奇怪的网络问题。最后，如果问题持续，尝试更换网络节点，优先选择美国、英国等主流地区。`,
  parsed: [
    {
      question: "没有海外信用卡，如何稳定订阅ChatGPT、Claude等服务？",
      answer: "短期方案（ChatGPT）：在iOS设备上，将支付宝地区切换到美国（如旧金山），购买Apple礼品卡充值到App Store，然后在ChatGPT App内通过内购订阅。\n通用方案（代充）：在淘宝等平台寻找可靠的代充服务商，注意选择信誉好、承诺封号包退的商家。\n长期稳定方案：参照群内经验，注册一家美国或英国公司，申请实体/虚拟信用卡，或开通Mercury等银行账户，从根本上解决支付问题。\n补充说明：直接购买成品号风险最高，不推荐。各类'野卡'（虚拟信用卡）近期被大规模封禁，稳定性差。",
      source: null
    },
    {
      question: "为什么我的Cursor/Claude Code等工具时好时坏，经常报错？", 
      answer: "99%的原因是网络代理问题。首先，确保代理服务本身稳定。其次，使用可靠的代理客户端，如Clash Verge Rev，并尝试开启TUN模式，这能更好地接管系统网络流量，减少奇怪的网络问题。最后，如果问题持续，尝试更换网络节点，优先选择美国、英国等主流地区。",
      source: null
    }
  ]
};

// 更新数据
data.sections['热门问答'] = qaContent;

// 写回文件
fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');

console.log('✅ 7月25日热门问答已更新！');
console.log('   问题数量:', qaContent.parsed.length);