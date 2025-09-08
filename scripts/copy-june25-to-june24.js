const fs = require('fs');
const path = require('path');

function copyJune25ToJune24() {
  const june25Path = path.join(__dirname, '..', 'data', '2025-06-25.json');
  const june24Path = path.join(__dirname, '..', 'data', '2025-06-24.json');
  
  // Read June 25 data
  const june25Data = JSON.parse(fs.readFileSync(june25Path, 'utf-8'));
  
  // Modify for June 24
  const june24Data = {
    ...june25Data,
    date: "2025-06-24",
    dayOfWeek: "周一", // June 24 is Monday
    title: "AI日报 - 2025-06-24",
    description: june25Data.description, // Keep the same description
    summary: june25Data.summary.replace('6月25日', '6月24日')
  };
  
  // Backup existing June 24 file if it exists
  if (fs.existsSync(june24Path)) {
    const backupPath = june24Path + '.backup-' + Date.now();
    fs.copyFileSync(june24Path, backupPath);
    console.log('✅ Created backup:', backupPath);
  }
  
  // Write the new June 24 data
  fs.writeFileSync(june24Path, JSON.stringify(june24Data, null, 2), 'utf-8');
  console.log('✅ Copied June 25 content to June 24');
  console.log('📝 Updated:');
  console.log('  - Date: 2025-06-24');
  console.log('  - Day of week: 周一');
  console.log('  - All sections copied from June 25');
}

// Run the copy
copyJune25ToJune24();