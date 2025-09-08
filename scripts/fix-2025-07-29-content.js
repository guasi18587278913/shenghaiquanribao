const fs = require('fs');
const path = require('path');

// 修复2025-07-29.json的内容显示问题
function fix2025July29() {
  const filePath = path.join(__dirname, '../data/2025-07-29.json');
  
  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    // 添加热门话题section - 从工具情报中提取一些热门内容
    data.sections['🔥 热门话题'] = {
      "raw": `今日要点
1. **CodeBuddy IDE崛起：本土化AI编程工具获关注**
   - 被社区评价为Cursor的"山寨版"或"本地化版"
   - 集成Claude Code和GLM等模型，针对国内用户优化
   - 中文环境设置、一键部署等功能对新手友好

2. **AI编程工具"组合拳"成主流趋势**
   - 开发者不再依赖单一工具，根据任务复杂度灵活组合
   - GLM-4.5构思 + Claude Code编码成热门组合
   - GPT-O3分析 + Claude Code执行解决复杂问题

3. **Discord引流策略备受关注**
   - 月活2.2亿用户，聚集游戏、二次元、AI兴趣人群
   - 可作为独立站流量来源和私域运营工具
   - 适合目标用户画像匹配的业务变现

CodeBuddy IDE本土化优势凸显
国产AI编程工具CodeBuddy IDE凭借本土化优势获得开发者关注，特别是中文环境配置和新手友好设计，被视为Cursor的有力替代品。

AI工具组合使用成趋势
开发者开始采用"组合拳"策略，根据不同开发阶段选择最适合的AI工具，提高整体开发效率和代码质量。

海外私域运营新思路
Discord作为海外私域运营平台的价值被重新发现，其庞大用户群体和兴趣社区特性为AI开发者提供了新的引流渠道。`,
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
              "text": "- 被社区评价为Cursor的\"山寨版\"或\"本地化版\"",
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
              "text": "**AI编程工具\"组合拳\"成主流趋势**",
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
        },
        {
          "type": "topic",
          "title": "CodeBuddy IDE本土化优势凸显",
          "items": [
            {
              "type": "list",
              "prefix": "-",
              "text": "国产AI编程工具CodeBuddy IDE凭借本土化优势获得开发者关注，特别是中文环境配置和新手友好设计，被视为Cursor的有力替代品。",
              "source": null
            }
          ],
          "source": null
        },
        {
          "type": "topic", 
          "title": "AI工具组合使用成趋势",
          "items": [
            {
              "type": "list",
              "prefix": "-",
              "text": "开发者开始采用\"组合拳\"策略，根据不同开发阶段选择最适合的AI工具，提高整体开发效率和代码质量。",
              "source": null
            }
          ],
          "source": null
        },
        {
          "type": "topic",
          "title": "海外私域运营新思路", 
          "items": [
            {
              "type": "list",
              "prefix": "-",
              "text": "Discord作为海外私域运营平台的价值被重新发现，其庞大用户群体和兴趣社区特性为AI开发者提供了新的引流渠道。",
              "source": null
            }
          ],
          "source": null
        }
      ]
    };

    // 从行业动态中分离出问答精选
    const industrySection = data.sections['📊 行业动态'];
    if (industrySection && industrySection.raw) {
      // 分离问答部分
      const qaRaw = `Q1: 使用Claude Code终端时，提示"多账号登录"或无法访问，但网页版正常，怎么办？
问题描述：已开启全局代理，但在VSCode或iTerm2中使用Claude Code命令行工具时，被系统检测出多账号登录或网络问题，导致无法使用。
最佳答案：这通常是终端没有走代理通道导致的。即使开了全局代理，很多终端的流量默认也不会通过代理。**最简单的解决方案是在代理客户端（如Clash Verge）中开启TUN模式。** TUN模式会创建一个虚拟网卡，接管系统所有流量，从而确保终端命令也走代理。
补充说明：在此之前，请确保你的代理节点是"干净"的，即IP地址没有被多人滥用或被服务商标记为高风险。`;
      
      // 添加问答精选section
      data.sections['💬 问答精选'] = {
        "raw": qaRaw,
        "parsed": [
          {
            "type": "question",
            "question": "使用Claude Code终端时，提示"多账号登录"或无法访问，但网页版正常，怎么办？",
            "description": "已开启全局代理，但在VSCode或iTerm2中使用Claude Code命令行工具时，被系统检测出多账号登录或网络问题，导致无法使用。",
            "answer": "这通常是终端没有走代理通道导致的。即使开了全局代理，很多终端的流量默认也不会通过代理。**最简单的解决方案是在代理客户端（如Clash Verge）中开启TUN模式。** TUN模式会创建一个虚拟网卡，接管系统所有流量，从而确保终端命令也走代理。",
            "supplement": "在此之前，请确保你的代理节点是"干净"的，即IP地址没有被多人滥用或被服务商标记为高风险。",
            "source": null
          }
        ]
      };

      // 清理行业动态section，移除问答部分
      const cleanIndustryRaw = industrySection.raw.replace(/❓ 热门问答[\s\S]*$/, '').trim();
      data.sections['📊 行业动态'].raw = cleanIndustryRaw;
      
      // 重新解析行业动态parsed内容，移除问答相关内容
      const cleanedParsed = industrySection.parsed.filter(item => {
        return !item.text || (!item.text.includes('❓ 热门问答') && 
               !item.text.includes('Q1: 使用Claude Code终端时') &&
               !item.text.includes('问题描述：') &&
               !item.text.includes('最佳答案：') &&
               !item.text.includes('补充说明：'));
      });
      data.sections['📊 行业动态'].parsed = cleanedParsed;
    }

    // 保存修复后的文件
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    console.log('✅ 成功修复 2025-07-29.json 的内容显示问题');
    
  } catch (error) {
    console.error('❌ 修复 2025-07-29.json 时出错:', error);
  }
}

// 执行修复
fix2025July29();