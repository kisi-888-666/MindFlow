import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { getTodayActivities, getWeeklyAnalytics, createActivity, getHabits, createHabit, completeHabit, getGoals, createGoal } from '../api';

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4'];

function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [todayStats, setTodayStats] = useState(null);
  const [weeklyData, setWeeklyData] = useState([]);
  const [habits, setHabits] = useState([]);
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 活动表单状态
  const [activityForm, setActivityForm] = useState({
    category: '工作',
    description: '',
    duration: 30,
    productivity_score: 7
  });
  
  // 习惯表单状态
  const [habitForm, setHabitForm] = useState({
    name: '',
    target_frequency: 7
  });
  
  // 目标表单状态
  const [goalForm, setGoalForm] = useState({
    title: '',
    description: '',
    target_hours: 10,
    deadline: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [today, weekly, habitsData, goalsData] = await Promise.all([
        getTodayActivities(),
        getWeeklyAnalytics(),
        getHabits(),
        getGoals()
      ]);
      
      setTodayStats(today);
      
      // 转换周数据为图表格式
      const chartData = Object.entries(weekly.weekly_data).map(([date, data]) => ({
        date: new Date(date).toLocaleDateString('zh-CN', { weekday: 'short' }),
        time: Math.round(data.total_time),
        score: data.productivity_score
      }));
      setWeeklyData(chartData);
      
      setHabits(habitsData);
      setGoals(goalsData);
    } catch (error) {
      console.error('加载数据错误:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddActivity = async (e) => {
    e.preventDefault();
    try {
      await createActivity(activityForm);
      setActivityForm({ category: '工作', description: '', duration: 30, productivity_score: 7 });
      loadData();
    } catch (error) {
      console.error('添加活动错误:', error);
    }
  };

  const handleAddHabit = async (e) => {
    e.preventDefault();
    try {
      await createHabit(habitForm);
      setHabitForm({ name: '', target_frequency: 7 });
      loadData();
    } catch (error) {
      console.error('添加习惯错误:', error);
    }
  };

  const handleCompleteHabit = async (habitId) => {
    try {
      await completeHabit(habitId);
      loadData();
    } catch (error) {
      console.error('完成习惯错误:', error);
    }
  };

  const handleAddGoal = async (e) => {
    e.preventDefault();
    try {
      const goalData = {
        ...goalForm,
        deadline: new Date(goalForm.deadline).toISOString()
      };
      await createGoal(goalData);
      setGoalForm({ title: '', description: '', target_hours: 10, deadline: '' });
      loadData();
    } catch (error) {
      console.error('添加目标错误:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const categoryData = todayStats?.category_breakdown 
    ? Object.entries(todayStats.category_breakdown).map(([name, value]) => ({ name, value: Math.round(value) }))
    : [];

  return (
    <div className="space-y-6">
      {/* 标签导航 */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-2 flex space-x-2">
        {['overview', 'activities', 'habits', 'goals'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === tab
                ? 'bg-indigo-600 text-white'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {tab === 'overview' ? '概览' : tab === 'activities' ? '活动' : tab === 'habits' ? '习惯' : '目标'}
          </button>
        ))}
      </div>

      {/* 概览标签页 */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* 统计卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="text-sm font-medium text-gray-500 dark:text-gray-400">今日专注时间</div>
              <div className="mt-2 text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                {Math.round(todayStats?.total_time || 0)} 分钟
              </div>
              <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                已记录 {todayStats?.activities_count || 0} 个活动
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="text-sm font-medium text-gray-500 dark:text-gray-400">生产力评分</div>
              <div className="mt-2 text-3xl font-bold text-green-600 dark:text-green-400">
                {todayStats?.avg_productivity_score || 0}/10
              </div>
              <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                {todayStats?.avg_productivity_score >= 7 ? '表现出色！🎉' : '继续加油！💪'}
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="text-sm font-medium text-gray-500 dark:text-gray-400">活跃连续记录</div>
              <div className="mt-2 text-3xl font-bold text-purple-600 dark:text-purple-400">
                {habits.filter(h => h.current_streak > 0).length}
              </div>
              <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                共 {habits.length} 个习惯
              </div>
            </div>
          </div>

          {/* 图表 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">每周进度</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="time" stroke="#6366f1" name="分钟数" />
                  <Line type="monotone" dataKey="score" stroke="#10b981" name="评分" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">今日类别分布</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* 活动标签页 */}
      {activeTab === 'activities' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">记录新活动</h3>
            <form onSubmit={handleAddActivity} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    类别
                  </label>
                  <select
                    value={activityForm.category}
                    onChange={(e) => setActivityForm({...activityForm, category: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                  >
                    {['工作', '学习', '运动', '社交', '娱乐', '家务'].map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    时长（分钟）
                  </label>
                  <input
                    type="number"
                    value={activityForm.duration}
                    onChange={(e) => setActivityForm({...activityForm, duration: Number(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                    min="1"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  描述
                </label>
                <input
                  type="text"
                  value={activityForm.description}
                  onChange={(e) => setActivityForm({...activityForm, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                  placeholder="你在做什么？"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  生产力评分（1-10）
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={activityForm.productivity_score}
                  onChange={(e) => setActivityForm({...activityForm, productivity_score: Number(e.target.value)})}
                  className="w-full"
                />
                <div className="text-center mt-2 text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  {activityForm.productivity_score}/10
                </div>
              </div>
              
              <button
                type="submit"
                className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium transition-colors"
              >
                记录活动
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 习惯标签页 */}
      {activeTab === 'habits' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">创建新习惯</h3>
            <form onSubmit={handleAddHabit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  习惯名称
                </label>
                <input
                  type="text"
                  value={habitForm.name}
                  onChange={(e) => setHabitForm({...habitForm, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                  placeholder="例如：晨间冥想"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  目标频率（每周次数）
                </label>
                <input
                  type="number"
                  value={habitForm.target_frequency}
                  onChange={(e) => setHabitForm({...habitForm, target_frequency: Number(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                  min="1"
                  max="7"
                  required
                />
              </div>
              
              <button
                type="submit"
                className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium transition-colors"
              >
                创建习惯
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {habits.map(habit => (
              <div key={habit.id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{habit.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      每周 {habit.target_frequency} 次
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                      🔥 {habit.current_streak}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      最佳：{habit.best_streak}
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => handleCompleteHabit(habit.id)}
                  className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors"
                >
                  ✓ 标记今日完成
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 目标标签页 */}
      {activeTab === 'goals' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">创建新目标</h3>
            <form onSubmit={handleAddGoal} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  目标标题
                </label>
                <input
                  type="text"
                  value={goalForm.title}
                  onChange={(e) => setGoalForm({...goalForm, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                  placeholder="例如：完成Python课程"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  描述
                </label>
                <textarea
                  value={goalForm.description}
                  onChange={(e) => setGoalForm({...goalForm, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                  rows="2"
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    目标小时数
                  </label>
                  <input
                    type="number"
                    value={goalForm.target_hours}
                    onChange={(e) => setGoalForm({...goalForm, target_hours: Number(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                    min="1"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    截止日期
                  </label>
                  <input
                    type="date"
                    value={goalForm.deadline}
                    onChange={(e) => setGoalForm({...goalForm, deadline: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                    required
                  />
                </div>
              </div>
              
              <button
                type="submit"
                className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium transition-colors"
              >
                创建目标
              </button>
            </form>
          </div>

          <div className="space-y-4">
            {goals.map(goal => (
              <div key={goal.id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{goal.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{goal.description}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                      截止日期：{new Date(goal.deadline).toLocaleDateString('zh-CN')}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                      {goal.progress}%
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {goal.current_hours}/{goal.target_hours}小时
                    </div>
                  </div>
                </div>
                
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div
                    className="bg-indigo-600 h-3 rounded-full transition-all"
                    style={{ width: `${Math.min(goal.progress, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
