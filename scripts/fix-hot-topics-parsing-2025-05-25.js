const fs = require('fs');

console.log('修复2025-05-25.json的热门话题解析问题...');

// 读取数据
const filePath = 'data/2025-05-25.json';
const rawData = JSON.parse(fs.readFileSync(filePath, 'utf8'));

// 创建备份
fs.writeFileSync(filePath + '.backup', JSON.stringify(rawData, null, 2));
console.log('✓ 已创建备份文件');

// 修复热门话题解析
const hotTopicSection = rawData.sections['🔥 热门话题'];
if (hotTopicSection && hotTopicSection.raw) {
  console.log('\n========== 原始数据分析 ==========');
  console.log('Raw数据:');
  console.log(hotTopicSection.raw);
  
  // 重新解析热门话题，将子项目正确分组到主话题下
  const newParsed = [];
  const lines = hotTopicSection.raw.split('\n').filter(line => line.trim());
  
  let currentTopic = null;
  
  for (const line of lines) {
    const trimmedLine = line.trim();
    
    // 检查是否为主话题标题（不以 - 开头的行）
    if (!trimmedLine.startsWith('-') && trimmedLine.length > 0) {
      // 如果有当前话题，先保存
      if (currentTopic) {
        newParsed.push(currentTopic);
      }
      
      // 创建新话题
      currentTopic = {
        type: "topic",
        title: trimmedLine,
        items: [],
        source: null
      };
    } else if (trimmedLine.startsWith('-') && currentTopic) {
      // 这是一个子项目，添加到当前话题下
      const itemText = trimmedLine.substring(1).trim(); // 移除 - 前缀
      currentTopic.items.push({
        type: "list",
        prefix: "-",
        text: itemText,
        source: null
      });
    }
  }
  
  // 添加最后一个话题
  if (currentTopic) {
    newParsed.push(currentTopic);
  }
  
  // 更新解析数据
  hotTopicSection.parsed = newParsed;
  
  console.log('\n========== 修复后的结构 ==========');
  console.log(`发现主话题数量: ${newParsed.length}`);
  newParsed.forEach((topic, index) => {
    console.log(`${index + 1}. ${topic.title} (${topic.items.length}个子项)`);
    topic.items.forEach((item, itemIndex) => {
      console.log(`   - ${item.text}`);
    });
  });
}

// 保存修复后的文件
fs.writeFileSync(filePath, JSON.stringify(rawData, null, 2));

console.log('\n========== 修复完成 ==========');
console.log('✅ 2025-05-25.json热门话题解析已修复');
console.log('✅ 子项目已正确归类到主话题下');
console.log('✅ 网站显示将不再重复');
console.log('\n请刷新网页查看修复效果！');