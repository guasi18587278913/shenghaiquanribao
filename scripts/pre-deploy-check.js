#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 部署前检查开始...\n');

let hasError = false;

// 检查必要文件
const requiredFiles = [
  'package.json',
  'next.config.js',
  'data/index.json',
  'pages/index.js',
  'pages/[date].js'
];

const requiredDirs = [
  'data',
  'pages',
  'components',
  'styles',
  'public'
];

// 检查文件
console.log('📋 检查必要文件...');
requiredFiles.forEach(file => {
  const filePath = path.join(process.cwd(), file);
  if (fs.existsSync(filePath)) {
    console.log(`  ✅ ${file}`);
  } else {
    console.log(`  ❌ ${file} - 文件不存在`);
    hasError = true;
  }
});

// 检查目录
console.log('\n📁 检查必要目录...');
requiredDirs.forEach(dir => {
  const dirPath = path.join(process.cwd(), dir);
  if (fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()) {
    console.log(`  ✅ ${dir}/`);
  } else {
    console.log(`  ❌ ${dir}/ - 目录不存在`);
    hasError = true;
  }
});

// 检查数据文件
console.log('\n📊 检查数据文件...');
const dataDir = path.join(process.cwd(), 'data');
const dataFiles = fs.readdirSync(dataDir).filter(file => file.endsWith('.json'));
console.log(`  找到 ${dataFiles.length} 个JSON文件`);

if (dataFiles.length < 2) {
  console.log('  ⚠️  警告：数据文件数量较少');
}

// 检查Node版本
console.log('\n🔧 检查环境...');
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.split('.')[0].substring(1));
if (majorVersion >= 14) {
  console.log(`  ✅ Node.js版本: ${nodeVersion}`);
} else {
  console.log(`  ❌ Node.js版本过低: ${nodeVersion} (需要 >= 14)`);
  hasError = true;
}

// 检查构建
console.log('\n🏗️  测试构建...');
const { execSync } = require('child_process');
try {
  console.log('  正在执行构建测试...');
  execSync('npm run build', { stdio: 'pipe' });
  console.log('  ✅ 构建成功');
} catch (error) {
  console.log('  ❌ 构建失败，请检查错误信息');
  hasError = true;
}

// 检查package.json中的脚本
console.log('\n📜 检查部署脚本...');
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const requiredScripts = ['build', 'start'];
requiredScripts.forEach(script => {
  if (packageJson.scripts && packageJson.scripts[script]) {
    console.log(`  ✅ ${script}: ${packageJson.scripts[script]}`);
  } else {
    console.log(`  ❌ 缺少脚本: ${script}`);
    hasError = true;
  }
});

// 总结
console.log('\n' + '='.repeat(50));
if (hasError) {
  console.log('❌ 部署检查失败，请修复上述问题后再试');
  process.exit(1);
} else {
  console.log('✅ 部署检查通过，可以开始部署！');
  console.log('\n下一步：');
  console.log('1. 执行 npx vercel 开始部署');
  console.log('2. 或将代码推送到GitHub后在Vercel控制台导入');
}