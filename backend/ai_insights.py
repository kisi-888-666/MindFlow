"""
使用OpenAI的AI驱动生产力洞察
"""
import os
from openai import OpenAI
from datetime import datetime, timedelta
from typing import Dict, List

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY", ""))

def generate_productivity_insights(activities_data: Dict, habits_data: List, goals_data: List) -> Dict:
    """从用户数据生成AI驱动的洞察"""
    
    if not os.getenv("OPENAI_API_KEY"):
        return {
            "summary": "连接OpenAI API密钥以获取AI洞察",
            "recommendations": [
                "追踪更多活动以获得更好的洞察",
                "设置具体目标以提高专注度",
                "保持持续的习惯以提高生产力"
            ],
            "productivity_score": 0
        }
    
    # 准备上下文
    context = f"""
    用户生产力数据：
    - 追踪的活动总数：{activities_data.get('activities_count', 0)}
    - 平均生产力评分：{activities_data.get('avg_productivity_score', 0)}
    - 记录的总时长：{activities_data.get('total_time', 0)} 分钟
    - 活跃习惯数：{len(habits_data)}
    - 有连续记录的习惯：{sum(1 for h in habits_data if h.get('current_streak', 0) > 0)}
    - 活跃目标数：{len(goals_data)}
    - 接近完成的目标：{sum(1 for g in goals_data if g.get('progress', 0) > 70)}
    
    类别分布：{activities_data.get('category_breakdown', {})}
    """
    
    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "你是一位生产力教练，正在分析用户数据。请提供3-5条可操作的洞察和建议。保持简洁和具体。用中文回复。"},
                {"role": "user", "content": f"分析这些生产力数据并提供洞察：\n{context}"}
            ],
            max_tokens=300,
            temperature=0.7
        )
        
        insights_text = response.choices[0].message.content
        insights_list = [line.strip() for line in insights_text.split('\n') if line.strip() and len(line.strip()) > 10]
        
        # 计算生产力评分
        base_score = min(activities_data.get('avg_productivity_score', 0) * 10, 100)
        habit_bonus = min(len([h for h in habits_data if h.get('current_streak', 0) > 0]) * 5, 20)
        goal_bonus = min(sum(g.get('progress', 0) for g in goals_data) / max(len(goals_data), 1) * 0.2, 20)
        
        total_score = round(min(base_score + habit_bonus + goal_bonus, 100), 1)
        
        return {
            "summary": insights_list[0] if insights_list else "继续追踪你的活动！",
            "recommendations": insights_list[1:4] if len(insights_list) > 1 else ["继续你当前的习惯"],
            "productivity_score": total_score
        }
    
    except Exception as e:
        return {
            "summary": f"洞察生成暂不可用：{str(e)}",
            "recommendations": ["持续追踪", "专注于高价值任务", "每周回顾你的目标"],
            "productivity_score": 50
        }

def categorize_activity(description: str) -> str:
    """使用AI自动分类活动"""
    categories = ["工作", "学习", "运动", "社交", "娱乐", "家务", "其他"]
    
    if not os.getenv("OPENAI_API_KEY"):
        return "其他"
    
    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": f"将活动分类为以下之一：{', '.join(categories)}。只回复类别名称。"},
                {"role": "user", "content": f"分类：{description}"}
            ],
            max_tokens=10,
            temperature=0.3
        )
        
        category = response.choices[0].message.content.strip()
        return category if category in categories else "其他"
    
    except:
        return "其他"
