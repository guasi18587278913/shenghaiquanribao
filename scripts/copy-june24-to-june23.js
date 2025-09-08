const fs = require('fs');
const path = require('path');

function copyJune24ToJune23() {
  const june24Path = path.join(__dirname, '..', 'data', '2025-06-24.json');
  const june23Path = path.join(__dirname, '..', 'data', '2025-06-23.json');
  
  // Read June 24 data
  const june24Data = JSON.parse(fs.readFileSync(june24Path, 'utf-8'));
  
  // Modify for June 23
  const june23Data = {
    ...june24Data,
    date: "2025-06-23",
    dayOfWeek: "周日", // June 23 is Sunday
    title: "AI日报 - 2025-06-23",
    description: june24Data.description, // Keep the same description
    summary: june24Data.summary.replace(/6月24日/g, '6月23日')
  };
  
  // Backup existing June 23 file if it exists
  if (fs.existsSync(june23Path)) {
    const backupPath = june23Path + '.backup-' + Date.now();
    fs.copyFileSync(june23Path, backupPath);
    console.log('✅ Created backup:', backupPath);
  }
  
  // Write the new June 23 data
  fs.writeFileSync(june23Path, JSON.stringify(june23Data, null, 2), 'utf-8');
  console.log('✅ Copied June 24 content to June 23');
  console.log('📝 Updated:');
  console.log('  - Date: 2025-06-23');
  console.log('  - Day of week: 周日');
  console.log('  - All sections copied from June 24');
}

// Run the copy
copyJune24ToJune23();