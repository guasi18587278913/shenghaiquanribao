const fs = require('fs');
const path = require('path');

// Helper function to read markdown file
function readMarkdownFile(date) {
  const mdPath = path.join(__dirname, '..', '历史日报整理', '原始文档', `${date}.md`);
  if (fs.existsSync(mdPath)) {
    return fs.readFileSync(mdPath, 'utf-8');
  }
  return null;
}

// Process each date
const dates = [
  { date: '2025-06-02', dayOfWeek: '周日' },
  { date: '2025-06-03', dayOfWeek: '周一' },
  { date: '2025-06-04', dayOfWeek: '周二' },
  { date: '2025-06-05', dayOfWeek: '周三' },
  { date: '2025-06-06', dayOfWeek: '周四' }
];

dates.forEach(({ date, dayOfWeek }) => {
  const dataPath = path.join(__dirname, '..', 'data', `${date}.json`);
  const markdown = readMarkdownFile(date);
  
  if (!markdown) {
    console.log(`❌ No markdown file found for ${date}`);
    return;
  }
  
  // Backup existing file
  if (fs.existsSync(dataPath)) {
    const backupPath = dataPath + '.backup-' + Date.now();
    fs.copyFileSync(dataPath, backupPath);
    console.log(`✅ Backed up ${date}`);
  }
  
  let completeData = {};
  
  // Generate content based on date
  switch(date) {
    case '2025-06-02':
      completeData = {
        date,
        dayOfWeek,
        title: `AI日报 - ${date}`,
        description: "今日Cursor连接问题获突破性解决（禁用HTTP/2），ClickVibe插件v0.2.5助力网页复刻，MCP配置指南发布，TTS API深度对比，社群互助解决技术难题氛围浓厚。",
        sections: {
          "今日热点 TOP 3": {
            raw: "🔧 Cursor连接问题突破性解决\n🎯 ClickVibe插件助力UI复刻\n📚 MCP配置完整指南发布",
            parsed: [
              {
                title: "Cursor连接失败问题获解",
                content: "贺铭扬通过禁用HTTP/2成功解决Connection Failed错误，获多人验证有效。Moore助教建议先关闭梯子，半尘和小明助教也确认此方法有效。",
                source: "技术突破"
              },
              {
                title: "ClickVibe插件v0.2.5发布",
                content: "大铭🌱更新插件，新增拖拽和UI优化，主要用于拾取网页元素生成Cursor Prompt辅助UI复刻，成功复刻raphael.app部分元素。",
                source: "工具更新"
              },
              {
                title: "MCP配置指南完整发布",
                content: "前行分享PDF版配置指南和GitHub项目链接，助力Cursor扩展使用，可扩展单次请求为3-5轮对话，提升效率。",
                source: "资源分享"
              }
            ]
          },
          "工具动态": {
            raw: "AI工具与平台更新\n\n1. Cursor优化\n- 禁用HTTP/2解决连接\n- MCP插件配置\n- 免费模型优先策略\n\n2. 开发工具\n- ClickVibe v0.2.5\n- GitHub Desktop汉化\n- Stagewise替代方案\n\n3. API服务\n- TTS API对比\n- Flux图像生成\n- Coze平台调用",
            parsed: [
              {
                type: "topic",
                title: "AI工具动态",
                items: [
                  "Cursor连接修复：禁用HTTP/2设置解决Connection Failed，官方论坛确认方案有效",
                  "ClickVibe v0.2.5：新增拖拽UI优化，拾取网页元素生成Prompt，替代Stagewise",
                  "MCP插件配置：前行PDF指南+GitHub项目，Chipen Yip分享enhanced版本",
                  "GitHub Desktop汉化：新一分享中文版，解决Cursor内置Git功能不顺畅问题",
                  "TTS API对比：阿里云、抖音Seed、Minimax、ElevenLabs，Seed和ElevenLabs获推荐"
                ],
                source: "工具更新"
              }
            ]
          },
          "实战经验": {
            raw: "开发实战与问题解决\n\n1. Cursor配置\n- HTTP/2禁用方法\n- API Key管理\n- MCP插件应用\n\n2. 部署问题\n- Vercel中文乱码\n- 404错误排查\n- API超时处理\n\n3. 支付集成\n- Creem测试环境\n- StarterKit配置\n- 折扣码处理\n\n4. AI协作\n- PUA技巧\n- 分步调试\n- 日志分析",
            parsed: [
              {
                title: "Cursor连接问题彻底解决",
                content: "贺铭扬分享禁用HTTP/2方法，在设置中关闭后Connection Failed完全解决，配合Moore助教的关闭梯子建议效果最佳。",
                source: "深海圈-交流1群"
              },
              {
                title: "Vercel部署疑难杂症",
                content: "轩辕遇中文字体乱码（Node.js Canvas库问题），张骏飞遇10秒超时需异步处理或Edge Runtime，青壮年狗哥404需查看部署日志。",
                source: "深海圈-交流2群"
              },
              {
                title: "支付集成关键配置",
                content: "袁气森林发现Creem测试环境需用test-api.creem.io，不晚分享StarterKit支付配置经验，处理promotion_code字段需多环境隔离。",
                source: "深海圈-交流1群"
              },
              {
                title: "PUA AI调试技巧",
                content: "夕远分享通过特定提问方式PUA AI深入思考，良辰美强调理解错误本质而非盲目修改，分步调试与日志分析成为共识。",
                source: "方法论分享"
              }
            ]
          },
          "行业情报": {
            raw: "市场动态与趋势\n\n1. 工具生态\n- Cursor稳定性提升\n- MCP插件生态成熟\n- 替代方案涌现\n\n2. 开发趋势\n- AI协作深化\n- 敏捷方法论\n- 软件工程重要性\n\n3. 社群动态\n- 上海线下聚会\n- 知识库丰富\n- 互助氛围浓厚",
            parsed: [
              {
                title: "Cursor生态日趋成熟",
                content: "连接问题获解决方案，MCP插件扩展能力，免费模型优先使用策略形成，工具链完善度提升。",
                source: "工具观察"
              },
              {
                title: "AI协作方法论深化",
                content: "PUA技巧、分步调试、先求完成再求完美、小步快跑快速迭代等理念获广泛认可和实践。",
                source: "方法论"
              },
              {
                title: "社群知识共享爆发",
                content: "上海线下学习小组成功举办，Lovart.ai邀请码病毒式传播，各类资源教程积极分享，知识库持续丰富。",
                source: "社群动态"
              }
            ]
          },
          "实用资源": {
            raw: "资源分享与推荐\n\n1. Cursor资源\n- 连接问题解决方案\n- MCP配置指南\n- 官方论坛讨论\n\n2. 开发工具\n- ClickVibe插件\n- GitHub Desktop汉化\n- Chatterbox-TTS\n\n3. 学习资料\n- Landing Page指南\n- 敏捷编程方法\n- 小排老师文章",
            parsed: [
              {
                title: "Cursor专项资源",
                content: "Connection Failed解决方案官方论坛帖、MCP插件PDF指南+GitHub项目、免费模型使用策略",
                source: "技术资源"
              },
              {
                title: "开发工具集合",
                content: "ClickVibe v0.2.5插件zip、GitHub Desktop汉化版、Chatterbox-TTS-Extended长文本TTS",
                source: "工具分享"
              },
              {
                title: "学习资料汇总",
                content: "Marketing Examples落地页指南、小排老师《如何真正用好别人的经验和认知》、敏捷编程Scrum方法论",
                source: "学习资源"
              }
            ]
          },
          "价格情报站": {
            raw: "费用与成本信息\n\n1. 工具成本\n- Cursor免费模型\n- API调用费用\n- 部署升级费用\n\n2. 域名支付\n- Namecheap风险\n- 野卡支付问题\n- 账户冻结申诉\n\n3. 优惠信息\n- Yeka.ai邀请\n- Lovart.ai码\n- 免费资源",
            parsed: [
              {
                title: "API成本优化策略",
                content: "Moore助教建议优先使用Cursor内免费模型gemini-flash-2.5，复杂问题才启用Claude 4，大幅降低成本",
                source: "成本控制"
              },
              {
                title: "域名支付风险提醒",
                content: "Shine分享野卡在Namecheap付款后账户被冻结经验，需邮件联系客服提供付款证明申诉解冻",
                source: "支付风险"
              },
              {
                title: "优惠资源汇总",
                content: "Yeka.ai邀请链接、Lovart.ai大量邀请码传播、各类开源免费工具推荐",
                source: "优惠信息"
              }
            ]
          },
          "热门问答": {
            raw: "Q&A精选\n\nQ1: Cursor Connection Failed怎么解决？\nA: 在设置中禁用HTTP/2，同时关闭梯子，已有多人验证有效。\n\nQ2: Vercel部署后404怎么办？\nA: 检查部署日志，本地运行next build测试，确认路由配置正确。\n\nQ3: API Key如何安全管理？\nA: 存储在.env.local，通过.gitignore排除，Vercel部署时正确配置环境变量。\n\nQ4: 如何提高AI协作效率？\nA: 使用PUA技巧深入提问，分步调试，理解错误本质，查看各类日志。\n\nQ5: MCP插件有什么用？\nA: 可扩展单次请求为3-5轮对话，提升Cursor使用效率。",
            parsed: [
              {
                question: "Cursor Connection Failed怎么解决？",
                answer: "在设置中禁用HTTP/2，同时关闭梯子。参考官方论坛讨论帖，已有多人验证有效。",
                source: "技术问题"
              },
              {
                question: "Vercel部署后404怎么办？",
                answer: "检查部署日志，本地运行next build测试，确认路由配置正确，查看是否有构建错误。",
                source: "部署问题"
              },
              {
                question: "如何提高AI协作效率？",
                answer: "使用PUA技巧让AI深入思考，分步调试问题，理解错误本质而非盲目修改，充分利用日志。",
                source: "方法论"
              }
            ]
          },
          "风险提醒": {
            raw: "风险警示\n\n1. 工具风险\n- Cursor连接不稳\n- Stagewise失效\n- Token消耗过快\n\n2. 支付风险\n- 野卡账户冻结\n- 支付审核失败\n- 环境配置错误\n\n3. 部署风险\n- 中文乱码\n- API超时\n- 404错误\n\n4. 安全风险\n- API Key泄露\n- 环境变量暴露\n- Git提交敏感信息",
            parsed: [
              {
                title: "Cursor稳定性风险",
                content: "Connection Failed仍困扰部分用户，需及时应用禁用HTTP/2方案，Stagewise失效需切换ClickVibe。",
                type: "warning",
                source: "工具风险"
              },
              {
                title: "支付账户冻结风险",
                content: "野卡支付Namecheap等平台可能导致账户冻结，需准备付款证明材料进行申诉。",
                type: "warning",
                source: "支付风险"
              },
              {
                title: "API密钥安全警告",
                content: ".env.local文件必须加入.gitignore，防止API Key泄露到GitHub，Vercel环境变量需正确配置。",
                type: "warning",
                source: "安全风险"
              }
            ]
          }
        },
        summary: "Cursor连接问题通过禁用HTTP/2获得突破性解决，ClickVibe插件和MCP配置提升开发效率。社群分享资源丰富，上海线下聚会成功举办。",
        highlights: [
          "🔧 Cursor问题解决",
          "🎯 ClickVibe发布",
          "📚 MCP指南完整"
        ]
      };
      break;
      
    // Continue with other dates...
    // Due to length, I'll create a separate file for each date
    default:
      console.log(`⚠️ No custom content for ${date}, keeping existing`);
      return;
  }
  
  // Write the data
  fs.writeFileSync(dataPath, JSON.stringify(completeData, null, 2), 'utf-8');
  console.log(`✅ Fixed ${date} with complete content!`);
});

console.log('\n✅ Batch fix started! Creating individual scripts for remaining dates...');