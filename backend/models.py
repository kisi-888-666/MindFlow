"""
数据库模型和Pydantic架构
用于额外的辅助功能和模型定义
"""
from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

# SQLAlchemy模型在main.py中定义以避免循环导入
# 此文件包含辅助函数和额外的架构

class DailyStats(BaseModel):
    """每日生产力统计"""
    date: str
    total_time: float
    productivity_score: float
    activities_count: int
    top_category: str

class WeeklyReport(BaseModel):
    """周总结报告"""
    week_start: datetime
    week_end: datetime
    total_productive_hours: float
    avg_daily_productivity: float
    completed_goals: int
    active_habits: int
    best_performing_day: str
    insights: List[str]

class ExportRequest(BaseModel):
    """数据导出请求"""
    format: str  # 'pdf' 或 'csv'
    start_date: datetime
    end_date: datetime
    include_habits: bool = True
    include_goals: bool = True
