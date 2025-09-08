const fs = require('fs');
const path = require('path');

function fix2025July29() {
  const filePath = path.join(__dirname, '../data/2025-07-29.json');
  
  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    // 添加热门话题section
    data.sections['🔥 热门话题'] = {
      "raw": "今日要点\\n1. **CodeBuddy IDE崛起：本土化AI编程工具获关注**\\n   - 被社区评价为Cursor的山寨版或本地化版\\n   - 集成Claude Code和GLM等模型，针对国内用户优化\\n   - 中文环境设置、一键部署等功能对新手友好\\n\\n2. **AI编程工具组合拳成主流趋势**\\n   - 开发者不再依赖单一工具，根据任务复杂度灵活组合\\n   - GLM-4.5构思 + Claude Code编码成热门组合\\n   - GPT-O3分析 + Claude Code执行解决复杂问题\\n\\n3. **Discord引流策略备受关注**\\n   - 月活2.2亿用户，聚集游戏、二次元、AI兴趣人群\\n   - 可作为独立站流量来源和私域运营工具\\n   - 适合目标用户画像匹配的业务变现",
      "parsed": [
        {
          "type": "topic",
          "title": "今日要点", 
          "items": [
            {
              "type": "list",
              "prefix": "-",
              "text": "**CodeBuddy IDE崛起：本土化AI编程工具获关注**",
              "source": null
            },
            {
              "type": "list",
              "prefix": "-", 
              "text": "- 被社区评价为Cursor的山寨版或本地化版",
              "source": null
            },
            {
              "type": "list",
              "prefix": "-",
              "text": "- 集成Claude Code和GLM等模型，针对国内用户优化",
              "source": null
            },
            {
              "type": "list",
              "prefix": "-",
              "text": "- 中文环境设置、一键部署等功能对新手友好",
              "source": null
            },
            {
              "type": "list",
              "prefix": "-",
              "text": "**AI编程工具组合拳成主流趋势**",
              "source": null
            },
            {
              "type": "list",
              "prefix": "-",
              "text": "- 开发者不再依赖单一工具，根据任务复杂度灵活组合",
              "source": null
            },
            {
              "type": "list", 
              "prefix": "-",
              "text": "- GLM-4.5构思 + Claude Code编码成热门组合",
              "source": null
            },
            {
              "type": "list",
              "prefix": "-",
              "text": "- GPT-O3分析 + Claude Code执行解决复杂问题",
              "source": null
            },
            {
              "type": "list",
              "prefix": "-",
              "text": "**Discord引流策略备受关注**",
              "source": null
            },
            {
              "type": "list",
              "prefix": "-",
              "text": "- 月活2.2亿用户，聚集游戏、二次元、AI兴趣人群",
              "source": null
            },
            {
              "type": "list",
              "prefix": "-",
              "text": "- 可作为独立站流量来源和私域运营工具",
              "source": null
            },
            {
              "type": "list",
              "prefix": "-",
              "text": "- 适合目标用户画像匹配的业务变现",
              "source": null
            }
          ],
          "source": null
        }
      ]
    };

    // 添加问答精选section
    data.sections['💬 问答精选'] = {
      "raw": "Q1: 使用Claude Code终端时，提示多账号登录或无法访问，但网页版正常，怎么办？\\n问题描述：已开启全局代理，但在VSCode或iTerm2中使用Claude Code命令行工具时，被系统检测出多账号登录或网络问题，导致无法使用。\\n最佳答案：这通常是终端没有走代理通道导致的。即使开了全局代理，很多终端的流量默认也不会通过代理。最简单的解决方案是在代理客户端（如Clash Verge）中开启TUN模式。TUN模式会创建一个虚拟网卡，接管系统所有流量，从而确保终端命令也走代理。\\n补充说明：在此之前，请确保你的代理节点是干净的，即IP地址没有被多人滥用或被服务商标记为高风险。",
      "parsed": [
        {
          "type": "question",
          "question": "使用Claude Code终端时，提示多账号登录或无法访问，但网页版正常，怎么办？",
          "description": "已开启全局代理，但在VSCode或iTerm2中使用Claude Code命令行工具时，被系统检测出多账号登录或网络问题，导致无法使用。",
          "answer": "这通常是终端没有走代理通道导致的。即使开了全局代理，很多终端的流量默认也不会通过代理。最简单的解决方案是在代理客户端（如Clash Verge）中开启TUN模式。TUN模式会创建一个虚拟网卡，接管系统所有流量，从而确保终端命令也走代理。",
          "supplement": "在此之前，请确保你的代理节点是干净的，即IP地址没有被多人滥用或被服务商标记为高风险。",
          "source": null
        }
      ]
    };

    // 保存修复后的文件
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    console.log('✅ 成功修复 2025-07-29.json 的内容显示问题');
    
  } catch (error) {
    console.error('❌ 修复 2025-07-29.json 时出错:', error);
  }
}

// 执行修复
fix2025July29();