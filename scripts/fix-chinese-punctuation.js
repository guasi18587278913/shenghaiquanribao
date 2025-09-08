#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '../data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.json'));

function fixChinesePunctuation(content) {
  // 替换中文引号
  content = content.replace(/"/g, '"');  // 左双引号
  content = content.replace(/"/g, '"');  // 右双引号
  content = content.replace(/'/g, "'");  // 左单引号
  content = content.replace(/'/g, "'");  // 右单引号
  
  // 替换中文标点符号
  content = content.replace(/，/g, ',');
  content = content.replace(/。/g, '.');
  content = content.replace(/：/g, ':');
  content = content.replace(/；/g, ';');
  content = content.replace(/！/g, '!');
  content = content.replace(/？/g, '?');
  content = content.replace(/（/g, '(');
  content = content.replace(/）/g, ')');
  content = content.replace(/【/g, '[');
  content = content.replace(/】/g, ']');
  content = content.replace(/《/g, '<');
  content = content.replace(/》/g, '>');
  
  return content;
}

files.forEach(file => {
  const filePath = path.join(dataDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  try {
    JSON.parse(content);
    console.log(`✅ ${file} 格式正确`);
    return;
  } catch {
    // 备份原文件
    fs.copyFileSync(filePath, filePath + '.backup');
    
    // 修复中文标点符号
    const fixed = fixChinesePunctuation(content);
    
    try {
      JSON.parse(fixed);
      fs.writeFileSync(filePath, fixed, 'utf8');
      console.log(`✅ 已修复: ${file}`);
    } catch (e) {
      console.error(`❌ 无法修复: ${file} - ${e.message}`);
    }
  }
});