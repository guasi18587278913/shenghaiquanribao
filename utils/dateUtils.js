// 日期工具函数

// 判断是否为周末
export function isWeekend(dateStr) {
  const date = new Date(dateStr);
  const day = date.getDay();
  return day === 0 || day === 6; // 0=周日, 6=周六
}

// 获取星期几（中文）
export function getDayOfWeek(dateStr) {
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const date = new Date(dateStr);
  return days[date.getDay()];
}

// 判断日期是否有实际内容
export function hasValidContent(data) {
  if (!data || !data.sections) return false;
  
  // 检查是否有至少一个板块有内容
  for (const [sectionName, sectionData] of Object.entries(data.sections)) {
    if (sectionData?.parsed?.length > 0) {
      return true;
    }
  }
  
  return false;
}

// 格式化日期显示
export function formatDateDisplay(dateStr) {
  const date = new Date(dateStr);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${month}月${day}日`;
}

// 获取日期状态
export function getDateStatus(dateStr, data) {
  const weekend = isWeekend(dateStr);
  const hasContent = hasValidContent(data);
  
  if (weekend && !hasContent) {
    return 'weekend-empty';  // 周末无内容
  } else if (weekend && hasContent) {
    return 'weekend-content'; // 周末有内容（特殊情况）
  } else if (!weekend && !hasContent) {
    return 'weekday-empty';   // 工作日无内容（需要补充）
  } else {
    return 'weekday-content';  // 工作日有内容（正常）
  }
}

// 过滤有效日期（用于首页展示）
export function filterValidDates(dates, dataMap) {
  return dates.filter(date => {
    const status = getDateStatus(date, dataMap[date]);
    // 只显示有内容的日期，或工作日空内容（提醒需要补充）
    return status === 'weekday-content' || 
           status === 'weekend-content' || 
           status === 'weekday-empty';
  });
}