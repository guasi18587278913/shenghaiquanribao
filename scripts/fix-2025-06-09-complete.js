const fs = require('fs');
const path = require('path');

function fixJune09() {
  const dataPath = path.join(__dirname, '..', 'data', '2025-06-09.json');
  
  // Backup existing file
  if (fs.existsSync(dataPath)) {
    const backupPath = dataPath + '.backup-' + Date.now();
    fs.copyFileSync(dataPath, backupPath);
    console.log('✅ Created backup:', backupPath);
  }
  
  const completeData = {
    date: "2025-06-09",
    dayOfWeek: "周日",
    title: "AI日报 - 2025-06-09",
    description: "今日两个交流群讨论极为热烈，Claude Code成为绝对焦点。银河星游AI故事引擎、张小岩MVP鼓机项目获关注，刘小排提出'Cursor for PPT'产品机会，不二学员售卖Dia账号赚回Mac mini。",
    sections: {
      "今日热点 TOP 3": {
        raw: "🔥 Claude Code压倒性优势引爆讨论\n🚀 AI故事引擎和MVP鼓机项目获关注\n💡 Cursor for PPT商机洞察",
        parsed: [
          {
            title: "Claude Code成绝对焦点",
            content: "编程能力强悍、体验丝滑，解决移动端适配'一把过'，远超Cursor。咸鱼账号120元+50元切换软件，但额度消耗快，引发成本讨论。",
            source: "工具热议"
          },
          {
            title: "AI故事引擎项目获赞",
            content: "银河星游分享移动端AI故事引擎，Claude Code解决适配问题效果奇佳。张小岩MVP鼓机项目引发性能优化讨论，展现社区共建氛围。",
            source: "项目展示"
          },
          {
            title: "Cursor for PPT商机洞察",
            content: "刘小排从筹备线下课PPT痛点发现产品机会，指出市面AI PPT产品体验远远不够，对话式PPT制作工具是巨大市场空白。",
            source: "商机发现"
          }
        ]
      },
      "工具动态": {
        raw: "AI工具与平台更新\n\n1. Claude Code优势\n- 编程能力强悍\n- 自主调试能力\n- 体验丝滑清晰\n\n2. 成本与获取\n- 咸鱼账号120元\n- 切换软件50元\n- API降成本方案\n\n3. 其他工具\n- Gemini 2.5 Pro\n- Windsurf Previews\n- Dia学习搭子",
        parsed: [
          {
            type: "topic",
            title: "AI工具动态",
            items: [
              "Claude Code：自己写代码自言自语调试半天，移动端适配一把过，太丝滑思路清晰",
              "Gemini 2.5 Pro：一次性修复Claude 4.0无法解决的bug，但喜欢过度优化加英文注释",
              "Windsurf Previews：定位页面元素比stagewise好太多，但与Next.js Server Actions有兼容问题",
              "Dia学习搭子：被誉为陪学私教，不二学员售卖账号两周赚回Mac mini",
              "Sizzy测试工具：强大的多设备同步测试工具，获赞'牛逼'"
            ],
            source: "工具评测"
          }
        ]
      },
      "实战经验": {
        raw: "开发实战与问题解决\n\n1. 移动端适配\n- F12调试与真机差异\n- Claude Code一把过\n- 性能优化要点\n\n2. 性能问题解决\n- GPU重绘太严重\n- requestAnimationFrame优化\n- 鼠标延迟卡顿\n\n3. Cursor工作流\n- 先读文件写todo\n- V0仿网站复刻\n- 控制对话轮次\n\n4. 网络配置\n- IP纯净度要求\n- TUN模式必开\n- 梯子配置正确",
        parsed: [
          {
            title: "移动端适配实战",
            content: "银河星游用Claude Code一把过解决任务栏适配，但F12调试与真机环境差异大导致bug。需要字幕功能满足上班摸鱼场景。",
            source: "深海圈-交流1群"
          },
          {
            title: "性能优化关键点",
            content: "张小岩鼓机项目GPU重绘严重，M1/M4芯片Mac均出现鼠标延迟。从requestAnimationFrame入手检查，快速发布优化版。",
            source: "深海圈-交流2群"
          },
          {
            title: "Cursor最佳工作流",
            content: "先让AI读文件开todo.list，用V0仿网站复刻page文件。控制窗口对话不超5-10次，否则易出bug。",
            source: "深海圈-交流1群"
          },
          {
            title: "Claude Code网络配置",
            content: "多人遇到无法打开问题，确认为IP不纯或梯子未开TUN模式。咸鱼账号需配合切换软件使用。",
            source: "深海圈-交流1群"
          }
        ]
      },
      "行业情报": {
        raw: "市场动态与趋势\n\n1. 产品方法论\n- 痛点痒点爽点\n- 起盘选痛点\n- 增长靠爽点\n\n2. 商业化案例\n- Dia账号售卖\n- 两周赚Mac mini\n- 社群变现典范\n\n3. 产品机会\n- Cursor for PPT\n- AI PPT体验差\n- 对话式制作",
        parsed: [
          {
            title: "需求三要素方法论",
            content: "广州航海家大会总结：起盘选痛点、增长靠爽点、留存靠痒点。精准定位用户需求类型决定产品策略。",
            source: "产品方法"
          },
          {
            title: "社群变现成功案例",
            content: "不二学员通过咸鱼售卖Dia账号，两周内赚回Mac mini费用，成为课程知识变现的明星案例。",
            source: "商业实践"
          },
          {
            title: "PPT工具巨大商机",
            content: "刘小排指出Gamma等AI PPT产品体验差，对话式PPT制作工具如Cursor for PPT是巨大市场空白。",
            source: "市场洞察"
          }
        ]
      },
      "实用资源": {
        raw: "资源分享与推荐\n\n1. 高价值Prompt\n- 暴躁老哥审视\n- 新手防错指令\n- JSON无注释技巧\n\n2. 工具资源\n- claude-code-router\n- Sizzy测试工具\n- AI工具导航站\n\n3. 学习资源\n- InfoQ深度文章\n- 广州航海家大会\n- 线下课补报",
        parsed: [
          {
            title: "高价值Prompt集",
            content: "暴躁老哥审视Prompt让AI用审视目光纠错，新手防错指令要求中文注释、翻译错误，特别强调JSON文件绝不包含注释",
            source: "Prompt分享"
          },
          {
            title: "开发工具资源",
            content: "claude-code-router降成本方案、Sizzy多设备同步测试、aidevtoolshub.com工具导航站",
            source: "工具推荐"
          },
          {
            title: "学习活动机会",
            content: "InfoQ深度解析Claude Code文章、杭州6月21-22日线下课仅50名额、6月9日19:00开放补报",
            source: "活动资源"
          }
        ]
      },
      "价格情报站": {
        raw: "费用与成本信息\n\n1. Claude Code成本\n- 咸鱼账号120元\n- 切换软件50元\n- 额度消耗很快\n\n2. API降成本\n- 麻雀第三方API\n- 逆向API方案\n- router项目\n\n3. 变现案例\n- Dia账号售卖\n- 两周赚Mac mini\n- 社群知识变现",
        parsed: [
          {
            title: "Claude Code使用成本",
            content: "咸鱼账号120元+切换软件50元，但额度消耗快。探讨通过麻雀API或逆向方案降成本",
            source: "成本分析"
          },
          {
            title: "知识变现成功案例",
            content: "不二学员售卖Dia学习搭子账号，两周赚回Mac mini费用，展示社群学习转化为收入",
            source: "变现案例"
          },
          {
            title: "线下课补报信息",
            content: "杭州6月21-22日海外AI产品线下课，6月9日19:00开放补报，仅50个名额",
            source: "课程信息"
          }
        ]
      },
      "热门问答": {
        raw: "Q&A精选\n\nQ1: Claude Code无法打开怎么办？\nA: 检查IP纯净度，必须开启梯子TUN模式，咸鱼账号需配合切换软件。\n\nQ2: 鼓机项目为什么卡顿？\nA: GPU重绘太严重，需检查requestAnimationFrame相关代码逻辑。\n\nQ3: Cursor对话多了容易出bug怎么办？\nA: 控制一个窗口对话不超5-10次，先读文件写todo再编码。\n\nQ4: 如何降低Claude Code成本？\nA: 尝试麻雀第三方API，或使用GitHub上的claude-code-router项目。\n\nQ5: F12调试正常但真机有bug？\nA: F12与真实手机环境存在差异，需要在真机上进行完整测试。",
        parsed: [
          {
            question: "Claude Code无法打开怎么办？",
            answer: "检查IP纯净度，必须开启梯子TUN模式。咸鱼购买的账号需要配合切换软件使用。",
            source: "网络问题"
          },
          {
            question: "鼓机项目为什么卡顿？",
            answer: "GPU重绘太严重一直吃显卡，需要检查requestAnimationFrame相关代码逻辑进行优化。",
            source: "性能问题"
          },
          {
            question: "如何降低Claude Code成本？",
            answer: "尝试接入麻雀等第三方API，或使用GitHub上的claude-code-router逆向项目。",
            source: "成本优化"
          }
        ]
      },
      "风险提醒": {
        raw: "风险警示\n\n1. 账号风险\n- 咸鱼账号不稳定\n- 额度消耗极快\n- 切换软件风险\n\n2. 开发风险\n- F12与真机差异大\n- 对话轮次过多出bug\n- 性能优化不当\n\n3. 网络风险\n- IP不纯无法使用\n- TUN模式必须开启\n- 梯子配置要正确\n\n4. 工具风险\n- Gemini过度优化\n- Windsurf兼容问题\n- Cursor持续报错",
        parsed: [
          {
            title: "Claude Code账号风险",
            content: "咸鱼账号稳定性无保障，额度消耗极快，切换软件可能导致封号风险。",
            type: "warning",
            source: "账号风险"
          },
          {
            title: "开发调试陷阱",
            content: "F12调试与真机环境差异大导致大量bug，Cursor对话超过5-10轮容易出错。",
            type: "warning",
            source: "开发风险"
          },
          {
            title: "网络配置要求高",
            content: "IP必须纯净，梯子必须开TUN模式，否则Claude Code完全无法使用。",
            type: "warning",
            source: "网络风险"
          }
        ]
      }
    },
    summary: "Claude Code以压倒性优势成为焦点，银河星游AI故事引擎和张小岩鼓机项目展示社区活力。刘小排提出Cursor for PPT商机，不二学员变现成功激励社群。",
    highlights: [
      "🔥 Claude Code热议",
      "🚀 MVP项目展示",
      "💡 PPT工具商机"
    ]
  };
  
  // Write the complete data
  fs.writeFileSync(dataPath, JSON.stringify(completeData, null, 2), 'utf-8');
  console.log('✅ Fixed 2025-06-09 with complete content from markdown!');
  console.log('📝 All 8 sections populated with detailed information');
}

// Run the fix
fixJune09();