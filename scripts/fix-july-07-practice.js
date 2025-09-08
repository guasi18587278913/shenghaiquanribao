const fs = require('fs');
const path = require('path');

// 修复7月7日实战经验显示问题
function fixJuly07Practice() {
  const jsonPath = path.join(process.cwd(), 'data', '2025-07-07.json');
  
  // 读取现有数据
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  
  // 修改实战经验的parsed结构，使其符合extractPracticeData函数的预期
  if (data.sections && data.sections['实战经验']) {
    // 保留原始数据
    const raw = data.sections['实战经验'].raw;
    
    // 重新构建parsed数据，使用正确的嵌套section结构
    data.sections['实战经验'].parsed = [
      {
        type: "section",
        title: "技术实践",
        cases: [
          {
            title: "通过创建新会话提升代码生成质量",
            method: "在使用AI编程助手（如Bolt、Cursor）时，如果第一次生成的代码bug很多，反复修复效果不佳，可以尝试一个简单技巧：重新开启一个全新的项目/会话，使用完全相同的初始指令。",
            data: "用户线下实验，同一指令，第一次生成的代码bug多，修复困难；第二次在新项目中一把成功，几乎无bug。",
            insight: "可复用经验：AI生成的稳定性存在波动，当陷入反复修复的循环时，\"重开一局\"可能是成本最低、效果最好的策略。",
            source: null
          },
          {
            title: "Next.js网站部署后更新不生效",
            method: "在Nginx配置中加入缓存禁用指令，强制每次都从后端拉取最新内容。\nproxy_cache off;\nproxy_ignore_headers Cache-Control;\nadd_header Cache-Control no-store;",
            data: "代码更新并重新部署后，浏览器访问到的仍是旧版内容，清除缓存无效。",
            insight: "可借鉴点：处理前端框架部署缓存问题时，除了清理项目缓存和浏览器缓存，还需检查服务器反向代理（如Nginx）的缓存配置。",
            source: null
          }
        ]
      }
    ];
  }
  
  // 写回文件
  fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), 'utf8');
  
  console.log('✅ 7月7日实战经验已修复！');
  console.log('修改内容：');
  console.log('- 将parsed数据改为嵌套的section结构');
  console.log('- 添加type: "section"和cases数组');
  console.log('- 确保每个案例有title、method、data、insight字段');
}

// 执行修复
fixJuly07Practice();