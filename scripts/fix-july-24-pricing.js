const fs = require('fs');
const path = require('path');

// 修复7月24日价格情报站显示问题
function fixJuly24Pricing() {
  const jsonPath = path.join(process.cwd(), 'data', '2025-07-24.json');
  
  // 读取现有数据
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  
  // 重构价格情报站数据为正确的表格格式
  if (data.sections && data.sections['价格情报站']) {
    data.sections['价格情报站'] = {
      "raw": "工具/服务价格对比\n\nClaude Pro\n官方价格：$20/月\n尼日利亚区：14,900 NGN/月（约$10-12/月）\n第三方代充：-\n其他渠道：-\n注意事项：价格已包含税。选择免税区地址可降低成本。\n\nChatGPT Plus\n官方价格：$20/月\n尼日利亚区：9,900 NGN/月（约$6-8/月）\n第三方代充：-\n其他渠道：-\n注意事项：价格已包含税。\n\nClaude $100 Plan\n官方价格：$100\n尼日利亚区：100,000 NGN\n第三方代充：-\n其他渠道：-\n注意事项：尼日利亚区Claude订阅价格明显高于ChatGPT Plus。",
      "parsed": [
        {
          "type": "priceTable",
          "items": [
            {
              "product": "Claude Pro",
              "officialPrice": "$20/月",
              "thirdParty": "-",
              "otherChannel": "尼日利亚区: 14,900 NGN/月（约$10-12/月）",
              "notes": "价格已包含税。选择免税区地址可降低成本。",
              "source": null
            },
            {
              "product": "ChatGPT Plus", 
              "officialPrice": "$20/月",
              "thirdParty": "-",
              "otherChannel": "尼日利亚区: 9,900 NGN/月（约$6-8/月）",
              "notes": "价格已包含税。",
              "source": null
            },
            {
              "product": "Claude $100 Plan",
              "officialPrice": "$100",
              "thirdParty": "-",
              "otherChannel": "尼日利亚区: 100,000 NGN",
              "notes": "尼日利亚区Claude订阅价格明显高于ChatGPT Plus。",
              "source": null
            }
          ]
        }
      ]
    };
  }
  
  // 写回文件
  fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), 'utf8');
  
  console.log('✅ 7月24日价格情报站已修复！');
  console.log('修改内容：');
  console.log('- 数据结构改为priceTable类型');
  console.log('- 添加officialPrice官方价格字段');
  console.log('- 将尼日利亚区价格放入otherChannel字段');
  console.log('- 保留notes注意事项');
  console.log('\n现在价格情报站将以表格形式正确显示：');
  console.log('- Claude Pro: $20/月 vs 尼日利亚区约$10-12/月');
  console.log('- ChatGPT Plus: $20/月 vs 尼日利亚区约$6-8/月');
  console.log('- Claude $100 Plan: 各区价格对比');
}

// 执行修复
fixJuly24Pricing();