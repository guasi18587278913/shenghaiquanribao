const fs = require('fs');
const path = require('path');

// Read the current data
const dataPath = path.join(__dirname, '../data/2025-07-30.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// Create a backup first
fs.writeFileSync(dataPath + '.backup-manual', JSON.stringify(data, null, 2));

// Manually create the correct structure for 工具动态
if (data.sections && data.sections['工具动态']) {
  data.sections['工具动态'] = {
    "newTools": [
      {
        "name": "SuperClaude",
        "description": "一个开源的Claude Code提示词框架，通过预设19个专业命令（如/test, /debug）和9大预定义角色（如产品经理、前端工程师），极大提升与Claude Code协作开发的效率和规范性。",
        "highlight": "将复杂的开发需求结构化、指令化，让非技术人员也能更精确地指挥AI完成复杂项目，降低了AI编程的门槛。",
        "link": "https://b23.tv/mM8ochJ",
        "source": "B站视频介绍"
      }
    ],
    "tips": [
      {
        "title": "Claude Code (CC) 的成本与稳定性",
        "content": "随着使用深入，CC的Token消耗速度极快，标准套餐额度（如$20/月）在重度使用下（尤其是周末）完全不够用，导致用户频繁遭遇额度限制。有用户反馈，重度使用下5小时消耗了9美元的Token。",
        "solutions": [
          {
            "method": "升级套餐",
            "description": "升级至100美元或更高额度的套餐以获取Opus使用权和更多额度"
          },
          {
            "method": "低价区订阅",
            "description": "通过尼日利亚等低价区Google Play礼品卡充值，降低订阅成本（详见【价格情报站】）"
          },
          {
            "method": "API调用",
            "description": "考虑使用API并配合中转服务，可能比官方订阅更具性价比"
          }
        ]
      },
      {
        "title": "在终端中直接使用claude命令报错",
        "content": "在终端（Terminal）中直接使用claude命令报错，但使用sudo claude可以运行。此问题通常是由于Claude Code安装或其依赖文件的权限不足，导致普通用户无法执行。",
        "solutions": [
          {
            "method": "临时解决",
            "description": "使用sudo命令运行"
          },
          {
            "method": "规范解决",
            "description": "检查并修复Claude Code相关目录的权限设置，避免长期使用root权限运行"
          }
        ]
      },
      {
        "title": "Paddle平台申请Alipay支付渠道审核缓慢",
        "content": "多位用户反馈遇到相同问题，邮件沟通回复延迟严重，审核周期长达一周以上。",
        "solutions": [
          {
            "method": "耐心等待",
            "description": "在提交时确保所有材料（如账单地址证明）清晰无误"
          },
          {
            "method": "推荐材料",
            "description": "使用国家电网的电费缴费记录作为账单证明，成功率较高"
          }
        ]
      },
      {
        "title": "Cursor等工具网络连接不稳定",
        "content": "频繁的网络报错，尤其是在使用特定AI工具时，即使开了全局代理和TUN模式。表明通用机场节点可能被服务商识别或质量不佳。",
        "solutions": [
          {
            "method": "配置静态IP",
            "description": "可以显著提高连接稳定性，避免因IP跳动导致的风控或服务中断"
          }
        ]
      }
    ]
  };
}

// Save the fixed data
fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

console.log('Successfully manually fixed 2025-07-30.json tool dynamics section');
console.log('Backup saved as 2025-07-30.json.backup-manual');

// Display the transformed structure
console.log('\nTransformed tool dynamics structure:');
console.log(JSON.stringify(data.sections['工具动态'], null, 2));