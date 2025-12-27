const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// 通用API调用函数
async function apiCall(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });
  
  if (!response.ok) {
    throw new Error(`API错误: ${response.statusText}`);
  }
  
  return response.json();
}

// ==================== 活动相关API ====================

export const createActivity = (data) => 
  apiCall('/api/activities', { method: 'POST', body: JSON.stringify(data) });

export const getActivities = () => 
  apiCall('/api/activities');

export const getTodayActivities = () => 
  apiCall('/api/activities/today');

// ==================== 习惯相关API ====================

export const createHabit = (data) => 
  apiCall('/api/habits', { method: 'POST', body: JSON.stringify(data) });

export const getHabits = () => 
  apiCall('/api/habits');

export const completeHabit = (habitId) => 
  apiCall(`/api/habits/${habitId}/complete`, { method: 'POST' });

// ==================== 目标相关API ====================

export const createGoal = (data) => 
  apiCall('/api/goals', { method: 'POST', body: JSON.stringify(data) });

export const getGoals = () => 
  apiCall('/api/goals');

export const updateGoalProgress = (goalId, hours) => 
  apiCall(`/api/goals/${goalId}/progress`, { 
    method: 'PUT', 
    body: JSON.stringify({ hours }) 
  });

// ==================== 分析相关API ====================

export const getWeeklyAnalytics = () => 
  apiCall('/api/analytics/weekly');
