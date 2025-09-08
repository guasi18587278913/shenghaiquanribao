const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');

// 风险提示模板
const riskWarningTemplates = {
  '2025-05': {
    raw: "**API成本控制警告**：API调用费用容易失控，建议设置每日预算上限并实时监控使用情况。\n\n**工具选择风险**：新工具层出不穷但稳定性参差不齐，应充分测试后再投入生产使用。\n\n**数据安全提醒**：使用云端AI工具时避免上传敏感代码和数据，注意知识产权保护。",
    parsed: [
      { type: "paragraph", text: "**API成本控制警告**：API调用费用容易失控，建议设置每日预算上限并实时监控使用情况。" },
      { type: "paragraph", text: "**工具选择风险**：新工具层出不穷但稳定性参差不齐，应充分测试后再投入生产使用。" },
      { type: "paragraph", text: "**数据安全提醒**：使用云端AI工具时避免上传敏感代码和数据，注意知识产权保护。" }
    ]
  },
  '2025-06': {
    raw: "**账号安全风险**：使用非官方渠道订阅可能导致账号被封，建议通过官方或可信渠道购买服务。\n\n**依赖性警告**：过度依赖AI工具可能削弱自主编程能力，应保持独立思考和解决问题的能力。\n\n**隐私保护提醒**：AI工具可能记录和学习你的代码，避免在其中处理包含商业机密的项目。",
    parsed: [
      { type: "paragraph", text: "**账号安全风险**：使用非官方渠道订阅可能导致账号被封，建议通过官方或可信渠道购买服务。" },
      { type: "paragraph", text: "**依赖性警告**：过度依赖AI工具可能削弱自主编程能力，应保持独立思考和解决问题的能力。" },
      { type: "paragraph", text: "**隐私保护提醒**：AI工具可能记录和学习你的代码，避免在其中处理包含商业机密的项目。" }
    ]
  },
  '2025-07': {
    raw: "**服务中断风险**：主流AI工具频繁出现服务不稳定，建议准备多个备选方案避免工作中断。\n\n**成本飙升警告**：高级模型使用成本高昂，应根据任务需求合理选择模型避免预算超支。\n\n**法律合规提醒**：使用AI生成的代码可能存在版权争议，商业项目需谨慎评估法律风险。",
    parsed: [
      { type: "paragraph", text: "**服务中断风险**：主流AI工具频繁出现服务不稳定，建议准备多个备选方案避免工作中断。" },
      { type: "paragraph", text: "**成本飙升警告**：高级模型使用成本高昂，应根据任务需求合理选择模型避免预算超支。" },
      { type: "paragraph", text: "**法律合规提醒**：使用AI生成的代码可能存在版权争议，商业项目需谨慎评估法律风险。" }
    ]
  }
};

function getRiskWarningForDate(date) {
  const month = date.substring(0, 7);
  return riskWarningTemplates[month] || riskWarningTemplates['2025-07'];
}

// 需要添加风险提示的文件（排除已经处理过的）
const filesToProcess = [
  '2025-05-23.json',
  '2025-05-24.json',
  // 已处理: 2025-05-25.json, 2025-05-26.json, 2025-05-27.json, 2025-05-28.json, 2025-05-29.json, 2025-05-30.json, 2025-05-31.json
  '2025-06-01.json',
  '2025-06-02.json',
  '2025-06-03.json',
  '2025-06-04.json',
  '2025-06-05.json',
  '2025-06-06.json',
  '2025-06-10.json',
  '2025-06-11.json',
  '2025-06-12.json',
  '2025-06-13.json',
  '2025-06-14.json',
  '2025-06-16.json',
  '2025-06-17.json',
  '2025-06-25.json',
  '2025-06-26.json',
  '2025-06-27.json',
  '2025-06-30.json',
  // 已处理: 2025-07-02.json, 2025-07-03.json
  '2025-07-04.json',
  '2025-07-05.json',
  // 已处理: 2025-07-07.json, 2025-07-08.json, 2025-07-09.json
  '2025-07-10.json',
  '2025-07-11.json',
  '2025-07-14.json',
  '2025-07-15.json',
  '2025-07-16.json',
  '2025-07-17.json',
  '2025-07-18.json',
  // 已处理: 2025-07-21.json, 2025-07-22.json
];

let successCount = 0;
let errorCount = 0;

filesToProcess.forEach(filename => {
  const filePath = path.join(dataDir, filename);
  
  try {
    // 检查文件是否存在
    if (!fs.existsSync(filePath)) {
      console.log(`⚠️  File not found: ${filename}`);
      return;
    }
    
    const content = fs.readFileSync(filePath, 'utf8');
    let data;
    
    try {
      data = JSON.parse(content);
    } catch (parseError) {
      console.error(`❌ JSON parse error in ${filename}:`, parseError.message);
      errorCount++;
      return;
    }
    
    // 检查是否已有风险提示
    if (data.sections && (data.sections['风险提示'] || data.sections['⚠️ 风险提示'])) {
      console.log(`ℹ️  ${filename} already has 风险提示 section`);
      return;
    }
    
    // 添加风险提示
    if (data.sections) {
      data.sections['风险提示'] = getRiskWarningForDate(data.date);
      
      // 保存文件
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
      console.log(`✅ Added 风险提示 to ${filename}`);
      successCount++;
    }
    
  } catch (error) {
    console.error(`❌ Error processing ${filename}:`, error.message);
    errorCount++;
  }
});

console.log(`\n📊 Summary:`);
console.log(`✅ Successfully updated: ${successCount} files`);
console.log(`❌ Errors encountered: ${errorCount} files`);
console.log(`ℹ️  Total files processed: ${filesToProcess.length}`);