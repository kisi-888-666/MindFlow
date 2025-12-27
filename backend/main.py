"""
MindFlow 后端 - FastAPI 应用程序
生产力分析API的主入口点
"""
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, Boolean, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from pydantic import BaseModel
from datetime import datetime, timedelta
from typing import List, Optional
import os

# 数据库设置
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./mindflow.db")
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# 数据库模型
class Activity(Base):
    """活动表"""
    __tablename__ = "activities"
    id = Column(Integer, primary_key=True, index=True)
    category = Column(String, index=True)  # 类别
    description = Column(Text)  # 描述
    duration = Column(Float)  # 时长（分钟）
    start_time = Column(DateTime, default=datetime.utcnow)  # 开始时间
    productivity_score = Column(Float, default=0.0)  # 生产力评分

class Habit(Base):
    """习惯表"""
    __tablename__ = "habits"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)  # 习惯名称
    target_frequency = Column(Integer)  # 目标频率（每周次数）
    current_streak = Column(Integer, default=0)  # 当前连续天数
    best_streak = Column(Integer, default=0)  # 最佳连续天数
    last_completed = Column(DateTime, nullable=True)  # 最后完成时间
    created_at = Column(DateTime, default=datetime.utcnow)  # 创建时间

class Goal(Base):
    """目标表"""
    __tablename__ = "goals"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)  # 目标标题
    description = Column(Text)  # 描述
    target_hours = Column(Float)  # 目标小时数
    current_hours = Column(Float, default=0.0)  # 当前小时数
    deadline = Column(DateTime)  # 截止日期
    completed = Column(Boolean, default=False)  # 是否完成
    created_at = Column(DateTime, default=datetime.utcnow)  # 创建时间

Base.metadata.create_all(bind=engine)

# Pydantic 数据验证模型
class ActivityCreate(BaseModel):
    """创建活动的请求模型"""
    category: str
    description: str
    duration: float
    productivity_score: Optional[float] = 0.0

class ActivityResponse(BaseModel):
    """活动响应模型"""
    id: int
    category: str
    description: str
    duration: float
    start_time: datetime
    productivity_score: float
    
    class Config:
        from_attributes = True

class HabitCreate(BaseModel):
    """创建习惯的请求模型"""
    name: str
    target_frequency: int

class HabitResponse(BaseModel):
    """习惯响应模型"""
    id: int
    name: str
    target_frequency: int
    current_streak: int
    best_streak: int
    last_completed: Optional[datetime]
    
    class Config:
        from_attributes = True

class GoalCreate(BaseModel):
    """创建目标的请求模型"""
    title: str
    description: str
    target_hours: float
    deadline: datetime

class GoalResponse(BaseModel):
    """目标响应模型"""
    id: int
    title: str
    description: str
    target_hours: float
    current_hours: float
    deadline: datetime
    completed: bool
    progress: float
    
    class Config:
        from_attributes = True

# FastAPI 应用
app = FastAPI(title="MindFlow API", version="1.0.0", description="个人生产力分析API")

# CORS中间件配置
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 生产环境应限制具体域名
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 数据库依赖
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ==================== 活动相关端点 ====================

@app.post("/api/activities", response_model=ActivityResponse, summary="创建活动")
def create_activity(activity: ActivityCreate, db: Session = Depends(get_db)):
    """记录一个新的活动"""
    db_activity = Activity(**activity.dict())
    db.add(db_activity)
    db.commit()
    db.refresh(db_activity)
    return db_activity

@app.get("/api/activities", response_model=List[ActivityResponse], summary="获取活动列表")
def get_activities(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """获取所有活动列表"""
    activities = db.query(Activity).order_by(Activity.start_time.desc()).offset(skip).limit(limit).all()
    return activities

@app.get("/api/activities/today", summary="获取今日统计")
def get_today_activities(db: Session = Depends(get_db)):
    """获取今日活动统计数据"""
    today = datetime.utcnow().date()
    activities = db.query(Activity).filter(
        Activity.start_time >= datetime.combine(today, datetime.min.time())
    ).all()
    
    total_time = sum(a.duration for a in activities)
    avg_score = sum(a.productivity_score for a in activities) / len(activities) if activities else 0
    
    # 按类别统计时长
    category_breakdown = {}
    for a in activities:
        category_breakdown[a.category] = category_breakdown.get(a.category, 0) + a.duration
    
    return {
        "total_time": total_time,
        "avg_productivity_score": round(avg_score, 2),
        "activities_count": len(activities),
        "category_breakdown": category_breakdown
    }

# ==================== 习惯相关端点 ====================

@app.post("/api/habits", response_model=HabitResponse, summary="创建习惯")
def create_habit(habit: HabitCreate, db: Session = Depends(get_db)):
    """创建一个新的习惯"""
    db_habit = Habit(**habit.dict())
    db.add(db_habit)
    db.commit()
    db.refresh(db_habit)
    return db_habit

@app.get("/api/habits", response_model=List[HabitResponse], summary="获取习惯列表")
def get_habits(db: Session = Depends(get_db)):
    """获取所有习惯列表"""
    return db.query(Habit).all()

@app.post("/api/habits/{habit_id}/complete", summary="完成习惯")
def complete_habit(habit_id: int, db: Session = Depends(get_db)):
    """标记习惯为今日已完成"""
    habit = db.query(Habit).filter(Habit.id == habit_id).first()
    if not habit:
        raise HTTPException(status_code=404, detail="习惯未找到")
    
    now = datetime.utcnow()
    if habit.last_completed:
        days_diff = (now.date() - habit.last_completed.date()).days
        if days_diff == 1:
            habit.current_streak += 1  # 连续天数+1
        elif days_diff > 1:
            habit.current_streak = 1  # 重置为1
    else:
        habit.current_streak = 1
    
    habit.best_streak = max(habit.best_streak, habit.current_streak)
    habit.last_completed = now
    db.commit()
    db.refresh(habit)
    return habit

# ==================== 目标相关端点 ====================

@app.post("/api/goals", response_model=GoalResponse, summary="创建目标")
def create_goal(goal: GoalCreate, db: Session = Depends(get_db)):
    """创建一个新的目标"""
    db_goal = Goal(**goal.dict())
    db.add(db_goal)
    db.commit()
    db.refresh(db_goal)
    response = GoalResponse.from_orm(db_goal)
    response.progress = (db_goal.current_hours / db_goal.target_hours * 100) if db_goal.target_hours > 0 else 0
    return response

@app.get("/api/goals", response_model=List[GoalResponse], summary="获取目标列表")
def get_goals(db: Session = Depends(get_db)):
    """获取所有活跃目标"""
    goals = db.query(Goal).filter(Goal.completed == False).all()
    result = []
    for goal in goals:
        goal_dict = GoalResponse.from_orm(goal)
        goal_dict.progress = round((goal.current_hours / goal.target_hours * 100) if goal.target_hours > 0 else 0, 1)
        result.append(goal_dict)
    return result

@app.put("/api/goals/{goal_id}/progress", summary="更新目标进度")
def update_goal_progress(goal_id: int, hours: float, db: Session = Depends(get_db)):
    """更新目标的进度"""
    goal = db.query(Goal).filter(Goal.id == goal_id).first()
    if not goal:
        raise HTTPException(status_code=404, detail="目标未找到")
    
    goal.current_hours += hours
    if goal.current_hours >= goal.target_hours:
        goal.completed = True
    db.commit()
    return {"message": "进度已更新", "current_hours": goal.current_hours}

# ==================== 分析相关端点 ====================

@app.get("/api/analytics/weekly", summary="获取周分析")
def get_weekly_analytics(db: Session = Depends(get_db)):
    """获取过去7天的活动分析数据"""
    week_ago = datetime.utcnow() - timedelta(days=7)
    activities = db.query(Activity).filter(Activity.start_time >= week_ago).all()
    
    # 初始化7天的数据
    daily_data = {}
    for i in range(7):
        date = (datetime.utcnow() - timedelta(days=6-i)).date()
        daily_data[str(date)] = {"total_time": 0, "productivity_score": 0, "count": 0}
    
    # 聚合数据
    for activity in activities:
        date_key = str(activity.start_time.date())
        if date_key in daily_data:
            daily_data[date_key]["total_time"] += activity.duration
            daily_data[date_key]["productivity_score"] += activity.productivity_score
            daily_data[date_key]["count"] += 1
    
    # 计算平均值
    for date_key in daily_data:
        if daily_data[date_key]["count"] > 0:
            daily_data[date_key]["productivity_score"] /= daily_data[date_key]["count"]
        daily_data[date_key]["productivity_score"] = round(daily_data[date_key]["productivity_score"], 2)
    
    return {"weekly_data": daily_data}

@app.get("/", summary="健康检查")
def root():
    """API健康检查端点"""
    return {"message": "MindFlow API 正在运行", "version": "1.0.0"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
