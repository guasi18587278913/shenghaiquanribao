const fs = require('fs');
const path = require('path');

// Get all JSON files in data directory
const dataDir = path.join(__dirname, '..', 'data');
const files = fs.readdirSync(dataDir)
  .filter(file => file.endsWith('.json') && !file.includes('backup') && file !== 'index.json')
  .sort();

console.log('Analyzing JSON files for issues...\n');

let filesWithIssues = [];

files.forEach(file => {
  const filePath = path.join(dataDir, file);
  
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(content);
    
    let issues = [];
    let hasSubsections = false;
    
    // Check for empty 热门话题
    if (data.sections && data.sections['热门话题']) {
      const hotTopics = data.sections['热门话题'];
      if (hotTopics.raw === '' && Array.isArray(hotTopics.parsed) && hotTopics.parsed.length === 0) {
        issues.push('Empty 热门话题');
        
        // Check if there are subsections
        if (hotTopics.subsections && Object.keys(hotTopics.subsections).length > 0) {
          hasSubsections = true;
        }
      }
    }
    
    // Check for missing 风险提示
    if (!data.sections || !data.sections['风险提示']) {
      issues.push('Missing 风险提示');
    }
    
    // Check for missing highlights
    if (!data.highlights || !Array.isArray(data.highlights)) {
      issues.push('Missing highlights array');
    }
    
    // Report if file has issues
    if (issues.length > 0) {
      filesWithIssues.push({
        file,
        issues,
        hasSubsections
      });
      
      console.log(`File: ${file}`);
      console.log(`Issues: ${issues.join(', ')}`);
      if (hasSubsections) {
        console.log('  → Has subsections that could populate empty main section');
      }
      console.log('');
    }
    
  } catch (error) {
    console.log(`Error processing ${file}: ${error.message}\n`);
  }
});

// Summary
console.log('\n=== SUMMARY ===');
console.log(`Total files analyzed: ${files.length}`);
console.log(`Files with issues: ${filesWithIssues.length}`);

// Group by issue type
const issueTypes = {};
filesWithIssues.forEach(item => {
  item.issues.forEach(issue => {
    if (!issueTypes[issue]) {
      issueTypes[issue] = [];
    }
    issueTypes[issue].push(item.file);
  });
});

console.log('\nBy issue type:');
Object.keys(issueTypes).forEach(issue => {
  console.log(`\n${issue} (${issueTypes[issue].length} files):`);
  issueTypes[issue].forEach(file => {
    const fileInfo = filesWithIssues.find(f => f.file === file);
    if (issue === 'Empty 热门话题' && fileInfo.hasSubsections) {
      console.log(`  - ${file} (has subsections)`);
    } else {
      console.log(`  - ${file}`);
    }
  });
});