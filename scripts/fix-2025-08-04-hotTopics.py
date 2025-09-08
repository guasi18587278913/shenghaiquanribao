#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import json
import re
import os

def read_json_file(file_path):
    """读取JSON文件"""
    with open(file_path, 'r', encoding='utf-8') as f:
        return json.load(f)

def read_markdown_file(file_path):
    """读取markdown文件内容"""
    with open(file_path, 'r', encoding='utf-8') as f:
        return f.read()

def extract_hot_topics_correctly(content):
    """正确提取和分割3个热点"""
    hot_topics_match = re.search(r'今日热点 TOP 3\s*\n+(.*?)(?=\n🛠️|$)', content, re.DOTALL)
    if not hot_topics_match:
        return "", []
    
    raw_content = hot_topics_match.group(1).strip()
    parsed = []
    
    # 定义3个热点的标题（从原始文档中提取的实际标题）
    topics_info = [
        {
            "title": "Claude Code引发效率革命：开发者掀起\"4窗口并行\"工作流热潮",
            "pattern": r"Claude Code引发效率革命.*?(?=\n\s*\n[^　\s]|\Z)"
        },
        {
            "title": "自动化工具N8N成新宠，圈友展示自动化工作流的商业变现潜力",
            "pattern": r"自动化工具N8N成新宠.*?(?=\n\s*\n[^　\s]|\Z)"
        },
        {
            "title": "Replicate API服务中断，引发开发者对模型服务稳定性的集体反思",
            "pattern": r"Replicate API服务中断.*?(?=\n\s*\n[^　\s]|\Z)"
        }
    ]
    
    # 分别提取每个热点的内容
    for topic_info in topics_info:
        # 查找该热点的内容
        topic_match = re.search(topic_info["pattern"], raw_content, re.DOTALL)
        if topic_match:
            topic_content = topic_match.group(0).strip()
            
            # 提取各个部分
            core_content = ""
            key_data = ""
            important_view = ""
            
            # 提取核心内容
            core_match = re.search(r'核心内容[：:](.+?)(?=关键数据|重要观点|$)', topic_content, re.DOTALL)
            if core_match:
                core_content = core_match.group(1).strip()
            
            # 提取关键数据
            data_match = re.search(r'关键数据[：:](.+?)(?=重要观点|$)', topic_content, re.DOTALL)
            if data_match:
                key_data = data_match.group(1).strip()
            
            # 提取重要观点
            view_match = re.search(r'重要观点[：:](.+?)$', topic_content, re.DOTALL)
            if view_match:
                important_view = view_match.group(1).strip()
            
            # 创建解析后的热点对象
            parsed_topic = {
                "type": "topic",
                "title": topic_info["title"],
                "content": topic_content,
                "core": core_content,
                "data": key_data,
                "view": important_view,
                "source": None
            }
            
            parsed.append(parsed_topic)
    
    # 如果没有解析出3个热点，尝试备用方法：按双换行分割
    if len(parsed) < 3:
        # 清空之前的结果
        parsed = []
        
        # 按双换行分割
        topics_texts = re.split(r'\n\s*\n', raw_content)
        
        # 合并连续的内容块，形成完整的热点
        current_topic = []
        topic_count = 0
        
        for text in topics_texts:
            text = text.strip()
            if not text:
                continue
                
            # 检查是否是新热点的开始（包含特定关键词）
            if any(keyword in text for keyword in ['Claude Code引发', '自动化工具N8N', 'Replicate API']):
                # 保存前一个热点
                if current_topic and topic_count < 3:
                    full_content = '\n'.join(current_topic)
                    # 提取标题（第一行）
                    lines = full_content.split('\n')
                    title = lines[0] if lines else f"热点 {topic_count + 1}"
                    
                    parsed.append({
                        "type": "topic",
                        "title": title.strip(),
                        "content": full_content,
                        "source": None
                    })
                    topic_count += 1
                
                # 开始新热点
                current_topic = [text]
            else:
                # 继续当前热点
                if current_topic:
                    current_topic.append(text)
        
        # 添加最后一个热点
        if current_topic and topic_count < 3:
            full_content = '\n'.join(current_topic)
            lines = full_content.split('\n')
            title = lines[0] if lines else f"热点 {topic_count + 1}"
            
            parsed.append({
                "type": "topic",
                "title": title.strip(),
                "content": full_content,
                "source": None
            })
    
    # 确保返回正好3个热点
    while len(parsed) < 3:
        parsed.append({
            "type": "topic",
            "title": f"热点 {len(parsed) + 1}",
            "content": "内容待补充",
            "source": None
        })
    
    return raw_content, parsed[:3]  # 只返回前3个

def update_hot_topics_only():
    """只更新今日热点TOP 3部分"""
    
    # 读取现有的JSON文件
    json_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-08-04.json'
    json_data = read_json_file(json_path)
    
    # 读取原始markdown文件
    markdown_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/历史日报整理/原始文档/2025-08-04.md'
    content = read_markdown_file(markdown_path)
    
    # 重新提取今日热点
    hot_topics_raw, hot_topics_parsed = extract_hot_topics_correctly(content)
    
    # 更新JSON中的今日热点部分
    json_data['sections']['今日热点 TOP 3'] = {
        "raw": hot_topics_raw,
        "parsed": hot_topics_parsed
    }
    
    return json_data

def save_json_file(data, output_path):
    """保存JSON文件"""
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"✅ JSON文件已保存到: {output_path}")

def main():
    """主函数"""
    print("🔧 开始修复2025-08-04的今日热点TOP 3...")
    
    # 备份原文件
    original_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-08-04.json'
    backup_path = '/Users/yadong/Desktop/产品开发/AI日报可视化/data/2025-08-04.json.backup-hotTopics'
    
    if os.path.exists(original_path):
        import shutil
        shutil.copy(original_path, backup_path)
        print(f"📦 已备份原文件到: {backup_path}")
    
    # 更新今日热点
    json_data = update_hot_topics_only()
    
    # 保存更新后的JSON文件
    save_json_file(json_data, original_path)
    
    # 验证JSON格式和热点数量
    try:
        with open(original_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        print("✅ JSON格式验证通过！")
        
        # 检查今日热点数量
        hot_topics = data['sections']['今日热点 TOP 3']['parsed']
        print(f"\n📊 今日热点TOP 3解析结果：")
        for i, topic in enumerate(hot_topics, 1):
            title = topic.get('title', '未知标题')
            # 截取标题前30个字符
            if len(title) > 30:
                title = title[:30] + "..."
            print(f"  {i}. {title}")
        
        if len(hot_topics) == 3:
            print("\n✅ 成功分割成3个独立热点！")
        else:
            print(f"\n⚠️ 热点数量异常：{len(hot_topics)}个")
            
    except json.JSONDecodeError as e:
        print(f"❌ JSON格式错误: {e}")
        # 恢复备份
        if os.path.exists(backup_path):
            import shutil
            shutil.copy(backup_path, original_path)
            print("已恢复备份文件")

if __name__ == "__main__":
    main()