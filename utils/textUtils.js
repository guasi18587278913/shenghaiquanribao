// 文本处理工具函数

/**
 * 将简单的markdown格式转换为HTML
 * 支持：**粗体** 转换为 <strong>粗体</strong>
 * @param {string} text - 包含markdown格式的文本
 * @returns {string} - 转换后的HTML字符串
 */
export function markdownToHtml(text) {
  if (!text || typeof text !== 'string') return text;
  
  // 将 **text** 转换为 <strong>text</strong>
  return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
}

/**
 * 渲染包含HTML标签的文本，返回dangerouslySetInnerHTML对象
 * @param {string} text - 包含HTML的文本
 * @returns {object} - React dangerouslySetInnerHTML 对象
 */
export function renderHtml(text) {
  return { __html: markdownToHtml(text || '') };
}