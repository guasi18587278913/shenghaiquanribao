const fs = require('fs');
const path = require('path');

// Read the current data
const dataPath = path.join(__dirname, '../data/2025-07-30.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// Create a backup first
fs.writeFileSync(dataPath + '.backup', JSON.stringify(data, null, 2));

// Transform the "工具动态" section
if (data.sections && data.sections['工具动态']) {
  const toolDynamics = data.sections['工具动态'];
  const toolDynamicsRaw = toolDynamics.raw || '';
  
  // Initialize the new structure
  const newToolDynamics = {
    newTools: [],
    tips: []
  };

  // Extract SuperClaude as a new tool
  const superClaudeMatch = toolDynamicsRaw.match(/工具名称：SuperClaude[\s\S]*?获取方式：[^\n]+/);
  if (superClaudeMatch) {
    const toolContent = superClaudeMatch[0];
    const description = toolContent.match(/功能描述：([^\n]+)/)?.[1]?.trim() || '';
    const highlights = toolContent.match(/亮点：([^\n]+)/)?.[1]?.trim() || '';
    const getMethod = toolContent.match(/获取方式：([^\n]+)/)?.[1]?.trim() || '';
    
    newToolDynamics.newTools.push({
      name: 'SuperClaude',
      description: description,
      features: highlights,
      link: getMethod
    });
  }

  // Extract problems and solutions as tips
  const problemPatterns = [
    {
      regex: /问题：在终端[\s\S]*?避免长期使用root权限运行。/,
      title: '终端使用Claude命令权限问题',
      problem: '在终端（Terminal）中直接使用claude命令报错，但使用sudo claude可以运行',
      solution: '虽然sudo可以临时解决，但更规范的做法是检查并修复Claude Code相关目录的权限设置，避免长期使用root权限运行'
    },
    {
      regex: /问题：Paddle平台[\s\S]*?成功率较高。/,
      title: 'Paddle平台Alipay支付审核',
      problem: 'Paddle平台申请Alipay支付渠道审核缓慢，邮件沟通回复延迟严重',
      solution: '耐心等待，或在提交时确保所有材料清晰无误。建议使用国家电网的电费缴费记录作为账单证明，成功率较高'
    },
    {
      regex: /问题：Cursor等工具[\s\S]*?服务中断。/,
      title: 'AI工具网络连接优化',
      problem: 'Cursor等工具网络连接不稳定，即使开了全局代理和TUN模式',
      solution: '配置静态IP，可以显著提高连接稳定性，避免因IP跳动导致的风控或服务中断'
    }
  ];

  // Extract Claude Code cost issue as a tip
  const ccCostMatch = toolDynamicsRaw.match(/Claude Code \(CC\) 的成本与稳定性[\s\S]*?更具性价比。/);
  if (ccCostMatch) {
    newToolDynamics.tips.push({
      title: 'Claude Code使用成本优化',
      content: 'CC的Token消耗速度极快，重度使用下5小时可消耗9美元。解决方案：1) 升级至100美元或更高额度套餐；2) 通过尼日利亚等低价区Google Play礼品卡充值降低成本；3) 考虑使用API配合中转服务'
    });
  }

  // Add problem solutions as tips
  problemPatterns.forEach(pattern => {
    if (pattern.regex.test(toolDynamicsRaw)) {
      newToolDynamics.tips.push({
        title: pattern.title,
        content: `问题：${pattern.problem}\n解决方案：${pattern.solution}`
      });
    }
  });

  // Replace the old structure with the new one
  data.sections['工具动态'] = newToolDynamics;
}

// Save the fixed data
fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

console.log('Successfully fixed 2025-07-30.json tool dynamics section');
console.log('Backup saved as 2025-07-30.json.backup');

// Display the transformed structure
console.log('\nTransformed tool dynamics structure:');
console.log(JSON.stringify(data.sections['工具动态'], null, 2));