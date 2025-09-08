// Markdown 处理工具函数

/**
 * 将 Markdown 格式的文本转换为 JSX 元素
 * 主要处理 **粗体** 格式，避免显示多余的星号
 */
export function processMarkdownText(text) {
  if (!text || typeof text !== 'string') {
    return text;
  }

  // 分割文本，处理 **text** 格式
  const parts = text.split(/(\*\*.*?\*\*)/g);
  
  return parts.map((part, index) => {
    // 检查是否是粗体格式 **text**
    const boldMatch = part.match(/^\*\*(.*?)\*\*$/);
    if (boldMatch) {
      return <strong key={index}>{boldMatch[1]}</strong>;
    }
    
    // 普通文本
    return part;
  });
}

/**
 * 检查文本中是否包含未处理的星号
 */
export function hasUnprocessedAsterisks(text) {
  if (!text || typeof text !== 'string') {
    return false;
  }
  
  // 移除正确格式的 **text** 后，检查是否还有孤立的星号
  const withoutBold = text.replace(/\*\*.*?\*\*/g, '');
  return withoutBold.includes('*');
}

/**
 * 清理文本中的多余星号（保留markdown格式）
 */
export function cleanExtraAsterisks(text) {
  if (!text || typeof text !== 'string') {
    return text;
  }
  
  // 保护正确的markdown格式 **text**
  const protectedParts = [];
  let protectedText = text.replace(/\*\*(.*?)\*\*/g, (match, content, offset) => {
    const placeholder = `__PROTECTED_${protectedParts.length}__`;
    protectedParts.push(match);
    return placeholder;
  });
  
  // 移除剩余的孤立星号
  protectedText = protectedText.replace(/\*/g, '');
  
  // 恢复受保护的部分
  protectedParts.forEach((part, index) => {
    protectedText = protectedText.replace(`__PROTECTED_${index}__`, part);
  });
  
  return protectedText;
}

/**
 * 分析文本中的星号使用情况
 */
export function analyzeAsterisks(text) {
  if (!text || typeof text !== 'string') {
    return {
      total: 0,
      pairs: 0,
      orphaned: 0,
      isValid: true
    };
  }
  
  const totalAsterisks = (text.match(/\*/g) || []).length;
  const boldMatches = text.match(/\*\*.*?\*\*/g) || [];
  const pairs = boldMatches.length;
  const pairAsterisks = pairs * 4; // 每个粗体格式用4个星号
  const orphaned = totalAsterisks - pairAsterisks;
  
  return {
    total: totalAsterisks,
    pairs: pairs,
    orphaned: orphaned,
    isValid: orphaned === 0,
    boldMatches: boldMatches
  };
}