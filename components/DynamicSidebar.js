import React from 'react';
import styles from '../styles/Layout.module.css';

const sectionIcons = {
  '今日热点 TOP 3': '🔥',
  '工具动态': '🛠️',
  '实战经验': '💡',
  '行业情报': '📊',
  '实用资源': '📚',
  '价格情报站': '💰',
  '热门问答': '💬',
  '风险提醒': '⚠️'
};

export default function DynamicSidebar({ sections, activeSection, onSectionChange }) {
  // 计算每个板块的内容数量
  const sectionStats = {};
  const availableSections = [];
  
  Object.entries(sections || {}).forEach(([sectionName, sectionData]) => {
    let count = 0;
    
    if (sectionData && sectionData.parsed && Array.isArray(sectionData.parsed)) {
      count = sectionData.parsed.length;
    }
    
    sectionStats[sectionName] = count;
    
    // 只添加有内容的板块到可用列表
    if (count > 0) {
      availableSections.push(sectionName);
    }
  });
  
  // 如果没有任何有内容的板块，显示所有板块但标记为空
  const sectionsToShow = availableSections.length > 0 
    ? availableSections 
    : Object.keys(sectionIcons);
  
  return (
    <div className={styles.sidebar}>
      <div className={styles.sectionTitle}>快速导航</div>
      
      {sectionsToShow.map(sectionName => {
        const count = sectionStats[sectionName] || 0;
        const hasContent = count > 0;
        const isActive = activeSection === sectionName;
        
        return (
          <div
            key={sectionName}
            className={`${styles.sidebarItem} ${isActive ? styles.active : ''} ${!hasContent ? styles.empty : ''}`}
            onClick={() => hasContent && onSectionChange(sectionName)}
            style={{ 
              cursor: hasContent ? 'pointer' : 'not-allowed',
              opacity: hasContent ? 1 : 0.4
            }}
          >
            <span className={styles.sidebarIcon}>
              {sectionIcons[sectionName] || '📄'}
            </span>
            <span className={styles.sidebarText}>
              {sectionName}
            </span>
            {count > 0 && (
              <span className={styles.sidebarCount}>
                {count}
              </span>
            )}
          </div>
        );
      })}
      
      {availableSections.length === 0 && (
        <div className={styles.noContent}>
          暂无内容
        </div>
      )}
    </div>
  );
}