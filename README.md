# 🧠 MindFlow - Personal Productivity Analytics Dashboard

<div align="center">

![MindFlow Logo](https://via.placeholder.com/512x256/6366f1/ffffff?text=🧠+MindFlow)

**Track · Analyze · Improve**

[![Python](https://img.shields.io/badge/Python-3.12+-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.122-009688.svg)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-18.2-61dafb.svg)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ed.svg)](https://www.docker.com/)

[Features](#-features) • [Quick Start](#-quick-start) • [Tech Stack](#-tech-stack) • [Documentation](#-project-documentation) • [Deployment](#-production-deployment)

---

</div>

## 📖 Project Overview

**MindFlow** is a modern full-stack web application designed to help individuals and teams track, analyze, and optimize daily productivity. Through intelligent time management, habit tracking, and AI-powered insights, everyone can become a productivity master.

### 🎯 Core Principles

- **Data-Driven**: Make decisions based on real data, not assumptions
- **Habit-First**: Achieve long-term goals through continuous small improvements
- **Simple & Intuitive**: Elegant interface design with zero learning curve
- **Privacy-Protected**: Your data stays under your control with self-hosting support

### ⚡ Quick Preview

One-command start (requires Docker)
git clone https://github.com/yourusername/mindflow.git
cd mindflow
docker-compose up -d

Access the app
open http://localhost:5173

text

---

## ✨ Features

### 🎯 Core Features

| Feature | Description | Status |
|---------|-------------|--------|
| ⏱️ **Time Tracking** | Log activity category, duration, and productivity score | ✅ Complete |
| 🔥 **Habit Tracking** | Build healthy habits, track streaks and completion rates | ✅ Complete |
| 🎯 **Goal Management** | Set SMART goals with automatic progress tracking | ✅ Complete |
| 📊 **Data Visualization** | Multiple charts showing productivity trends and patterns | ✅ Complete |
| 🤖 **AI Insights** | OpenAI-powered intelligent analysis and recommendations (optional) | ✅ Complete |
| 🌙 **Dark Mode** | Eye-friendly dark theme with instant toggle | ✅ Complete |
| 📱 **Responsive Design** | Perfect for desktop, tablet, and mobile | ✅ Complete |
| 🔄 **Real-time Sync** | Auto-save data without manual refresh | ✅ Complete |

### 🚀 Coming Soon

- [ ] 📤 Data Export (PDF/CSV/JSON)
- [ ] 🍅 Pomodoro Timer Integration
- [ ] 🔔 Smart Reminders and Notifications
- [ ] 👥 Team Collaboration Features
- [ ] 📅 Calendar Integration
- [ ] 🌐 Multi-language Support
- [ ] 📲 Mobile App (React Native)
- [ ] 🔐 User Authentication System

---

## 🏗️ Project Architecture

### File Structure

mindflow/
├── 📁 backend/ # Backend service
│ ├── main.py # FastAPI main app (259 lines)
│ ├── models.py # Data models & schemas
│ ├── ai_insights.py # AI analysis module
│ ├── requirements.txt # Python dependencies
│ └── Dockerfile # Backend container config
│
├── 📁 frontend/ # Frontend application
│ ├── src/
│ │ ├── App.jsx # Root component
│ │ ├── components/
│ │ │ └── Dashboard.jsx # Dashboard (400 lines)
│ │ ├── api.js # API client
│ │ └── main.jsx # Entry point
│ ├── index.html # HTML template
│ ├── package.json # Node dependencies
│ ├── vite.config.js # Vite config
│ └── Dockerfile # Frontend container config
│
├── docker-compose.yml # Docker orchestration
├── .env.example # Environment variable template
├── LICENSE # Apache 2.0 license
└── README.md # Project documentation (this file)

text

### System Architecture

┌─────────────────────────────────────────────────────────────┐
│ UI Layer │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ │
│ │ Overview │ │ Activities │ │ Habits │ │
│ └──────────────┘ └──────────────┘ └──────────────┘ │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ │
│ │ Goals │ │ Charts │ │ AI Insights │ │
│ └──────────────┘ └──────────────┘ └──────────────┘ │
└────────────────────┬────────────────────────────────────────┘
│ React + Vite + TailwindCSS
│
┌────────────────────┴────────────────────────────────────────┐
│ API Layer │
│ ┌──────────────────────────────────────────────────────┐ │
│ │ FastAPI RESTful API │ │
│ │ /activities /habits /goals /analytics │ │
│ └──────────────────────────────────────────────────────┘ │
└────────────────────┬────────────────────────────────────────┘
│
┌────────────────────┴────────────────────────────────────────┐
│ Business Logic Layer │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ │
│ │ SQLAlchemy │ │ Pydantic │ │ OpenAI API │ │
│ │ ORM │ │ Validation │ │ AI Analysis │ │
│ └──────────────┘ └──────────────┘ └──────────────┘ │
└────────────────────┬────────────────────────────────────────┘
│
┌────────────────────┴────────────────────────────────────────┐
│ Data Persistence Layer │
│ ┌──────────────────────────────────────────────────────┐ │
│ │ SQLite Database (extensible to PostgreSQL) │ │
│ │ activities | habits | goals | analytics │ │
│ └──────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘

text

---

## 💻 Tech Stack

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| [Python](https://www.python.org/) | 3.12+ | Programming Language |
| [FastAPI](https://fastapi.tiangolo.com/) | 0.122.0 | Web Framework |
| [SQLAlchemy](https://www.sqlalchemy.org/) | 2.0.36 | ORM |
| [Pydantic](https://pydantic.dev/) | 2.10.5 | Data Validation |
| [Uvicorn](https://www.uvicorn.org/) | 0.32.0 | ASGI Server |
| [OpenAI](https://openai.com/) | 1.59.5 | AI Integration |
| [SQLite](https://www.sqlite.org/) | 3.x | Database |

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| [React](https://react.dev/) | 18.2.0 | UI Framework |
| [Vite](https://vitejs.dev/) | 5.0.0 | Build Tool |
| [TailwindCSS](https://tailwindcss.com/) | 3.x | CSS Framework |
| [Recharts](https://recharts.org/) | 2.10.0 | Charting Library |

### DevOps

| Technology | Version | Purpose |
|------------|---------|---------|
| [Docker](https://www.docker.com/) | Latest | Containerization |
| [Docker Compose](https://docs.docker.com/compose/) | Latest | Service Orchestration |

---

## 🚀 Quick Start

### Prerequisites

Choose your installation method:

#### Option 1: Docker (Recommended) ✨
- ✅ [Docker](https://docs.docker.com/get-docker/) >= 20.10
- ✅ [Docker Compose](https://docs.docker.com/compose/install/) >= 2.0

#### Option 2: Local Development
- ✅ [Python](https://www.python.org/downloads/) >= 3.12
- ✅ [Node.js](https://nodejs.org/) >= 18.0
- ✅ [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

#### 🐳 Option 1: Docker One-Command Deploy (Recommended)

1. Clone the project
git clone https://github.com/yourusername/mindflow.git
cd mindflow

2. Configure environment (optional)
cp .env.example .env

Edit .env to add your OpenAI API Key (if you want AI features)
3. Start all services
docker-compose up -d

4. Check service status
docker-compose ps

5. View logs
docker-compose logs -f

6. Stop services
docker-compose down

text

#### 🛠️ Option 2: Local Development Setup

**Backend:**

Enter backend directory
cd backend

Create virtual environment
python -m venv venv

Activate virtual environment
Linux/Mac:
source venv/bin/activate

Windows:
venv\Scripts\activate

Install dependencies
pip install -r requirements.txt

Start backend service
python main.py

Or use uvicorn
uvicorn main:app --reload --host 0.0.0.0 --port 8000

text

**Frontend:**

New terminal, enter frontend directory
cd frontend

Install dependencies
npm install

or
yarn install

Start dev server
npm run dev

or
yarn dev

text

### Access the Application

Once running, visit:

- 🌐 **Frontend UI**: http://localhost:5173
- 🔧 **Backend API**: http://localhost:8000
- 📚 **API Docs**: http://localhost:8000/docs (Swagger UI)
- 📖 **Alternative Docs**: http://localhost:8000/redoc (ReDoc)

---

## 📖 Project Documentation

### API Endpoints

#### Activity Management

Create activity
POST /api/activities
Content-Type: application/json

{
"category": "Work",
"description": "Write project documentation",
"duration": 60,
"productivity_score": 8
}

Get activity list
GET /api/activities?skip=0&limit=100

Get today's statistics
GET /api/activities/today

text

#### Habit Management

Create habit
POST /api/habits
Content-Type: application/json

{
"name": "Morning reading",
"target_frequency": 7
}

Get habit list
GET /api/habits

Mark habit complete
POST /api/habits/{habit_id}/complete

text

#### Goal Management

Create goal
POST /api/goals
Content-Type: application/json

{
"title": "Learn Python",
"description": "Complete FastAPI course",
"target_hours": 20,
"deadline": "2025-12-31T23:59:59Z"
}

Get goal list
GET /api/goals

Update goal progress
PUT /api/goals/{goal_id}/progress
Content-Type: application/json

{
"hours": 2
}

text

#### Analytics

Get weekly analytics
GET /api/analytics/weekly

text

### Data Models

#### Activity

{
"id": 1,
"category": "Work", # Category: Work/Learning/Exercise/Social/Entertainment/Chores
"description": "Write code", # Description
"duration": 60, # Duration (minutes)
"productivity_score": 8.0, # Productivity score (1-10)
"start_time": "2025-12-26T10:00:00Z" # Start time
}

text

#### Habit

{
"id": 1,
"name": "Morning meditation", # Habit name
"target_frequency": 7, # Target frequency (times per week)
"current_streak": 15, # Current streak (days)
"best_streak": 30, # Best streak
"last_completed": "2025-12-26T08:00:00Z" # Last completion time
}

text

#### Goal

{
"id": 1,
"title": "Complete project", # Goal title
"description": "...", # Description
"target_hours": 50, # Target hours
"current_hours": 25, # Current hours logged
"progress": 50.0, # Progress percentage
"deadline": "2025-12-31T23:59:59Z", # Deadline
"completed": false # Completion status
}

text

---

## 🎯 Usage Guide

### 1. Track Activities

<div align="center">

┌──────────────────────────────────────┐
│ Log New Activity │
├──────────────────────────────────────┤
│ Category: [Work ▼] │
│ Duration: minutes │
│ Description: [Write project docs] │
│ Productivity: ━━━━━●━━━━ 8/10 │
│ │
│ [ Log Activity ] │
└──────────────────────────────────────┘

text

</div>

**Steps:**
1. Switch to "Activities" tab
2. Select activity category
3. Enter description and duration
4. Slide to set productivity score (1-10)
5. Click "Log Activity"

**Tip:** Log activities promptly for more accurate analysis.

### 2. Build Habits

<div align="center">

┌──────────────────────────────────────┐
│ Morning Reading 🔥 15 │
│ 7x per week Best: 30 │
│ │
│ [✓ Mark as Done Today] │
└──────────────────────────────────────┘

text

</div>

**Steps:**
1. Go to "Habits" tab
2. Create new habit, set target frequency
3. Click "Mark as Done Today" after completion each day
4. Watch your streak grow

**Tip:** Consecutive completions earn the "fire" badge—keep the streak alive!

### 3. Set Goals

<div align="center">

┌──────────────────────────────────────┐
│ Complete Python Course 50% │
│ Master FastAPI 25/50hrs │
│ Due: 2025-12-31 │
│ ━━━━━━━━━━━━━━━━━━━━ │
└──────────────────────────────────────┘

text

</div>

**Steps:**
1. Open "Goals" tab
2. Fill in goal title, description, target hours
3. Set deadline
4. System automatically tracks progress based on logged activities

**Tip:** Set specific, measurable goals for better results.

### 4. View Analytics

<div align="center">

📊 Weekly Progress 🥧 Today's Distribution

Minutes Work 40%
▲ Learning 30%
120│ ● Exercise 20%
80│ ● ● Other 10%
40│● ●
└─────────────
Mon Tue Wed Thu Fri

text

</div>

**Features:**
- 📈 Weekly time trends
- 📊 Category time distribution
- 🎯 Productivity score trends
- 🔥 Habit completion status
- 📋 Goal progress overview

---

## 🔧 Configuration

### Environment Variables

Create a `.env` file and configure:

===========================================
MindFlow Environment Configuration
===========================================
OpenAI API Configuration (optional - for AI insights)
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

Database Configuration
DATABASE_URL=sqlite:///./mindflow.db

PostgreSQL example:
DATABASE_URL=postgresql://user:password@localhost:5432/mindflow
API Server Configuration
API_HOST=0.0.0.0
API_PORT=8000
API_RELOAD=true

Frontend Configuration
VITE_API_URL=http://localhost:8000

Log Level
LOG_LEVEL=INFO

CORS Configuration (restrict in production)
CORS_ORIGINS=["http://localhost:5173"]

text

### Database Configuration

#### Using SQLite (Default)

DATABASE_URL=sqlite:///./mindflow.db

text

#### Switch to PostgreSQL

1. Install PostgreSQL driver
pip install psycopg2-binary

2. Update environment variable
DATABASE_URL=postgresql://username:password@localhost:5432/mindflow

3. Create database
createdb mindflow

text

#### Switch to MySQL

1. Install MySQL driver
pip install pymysql

2. Update environment variable
DATABASE_URL=mysql+pymysql://username:password@localhost:3306/mindflow

text

### AI Configuration

1. Visit [OpenAI Platform](https://platform.openai.com/)
2. Create an API key
3. Add to `.env` file:

OPENAI_API_KEY=sk-your-api-key-here

text

**Note:** AI features are optional. MindFlow works fine without them.

---

## 🧪 Testing

### Backend Testing

Enter backend directory
cd backend

Install test dependencies
pip install pytest pytest-cov httpx

Run tests
pytest

With coverage report
pytest --cov=. --cov-report=html

View coverage report
open htmlcov/index.html

text

### Frontend Testing

Enter frontend directory
cd frontend

Install test dependencies
npm install --save-dev vitest @testing-library/react

Run tests
npm test

With coverage
npm test -- --coverage

text

### API Testing

Test API with curl
Health check
curl http://localhost:8000/

Create activity
curl -X POST http://localhost:8000/api/activities
-H "Content-Type: application/json"
-d '{
"category": "Work",
"description": "API test",
"duration": 30,
"productivity_score": 8
}'

Get today's stats
curl http://localhost:8000/api/activities/today

text

---

## 🚢 Production Deployment

### Docker Production Deployment

1. Build production images
docker-compose -f docker-compose.prod.yml build

2. Start services
docker-compose -f docker-compose.prod.yml up -d

3. View logs
docker-compose -f docker-compose.prod.yml logs -f

4. Scale services (load balancing)
docker-compose -f docker-compose.prod.yml up -d --scale backend=3

text

### Nginx Configuration Example

/etc/nginx/sites-available/mindflow
upstream backend {
server localhost:8000;
}

server {
listen 80;
server_name mindflow.example.com;

text
# Frontend static files
location / {
    root /var/www/mindflow/frontend/dist;
    try_files $uri $uri/ /index.html;
}

# API proxy
location /api {
    proxy_pass http://backend;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
}

# WebSocket support (if needed)
location /ws {
    proxy_pass http://backend;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
}
}

text

### Systemd Service Configuration

/etc/systemd/system/mindflow-backend.service
[Unit]
Description=MindFlow Backend Service
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/opt/mindflow/backend
Environment="PATH=/opt/mindflow/backend/venv/bin"
ExecStart=/opt/mindflow/backend/venv/bin/uvicorn main:app --host 0.0.0.0 --port 8000
Restart=always

[Install]
WantedBy=multi-user.target

text

### Cloud Platform Deployment

#### Vercel (Frontend)

Install Vercel CLI
npm i -g vercel

Deploy frontend
cd frontend
vercel --prod

text

#### Railway (Full Stack)

Install Railway CLI
npm i -g @railway/cli

Login and initialize
railway login
railway init

Deploy
railway up

text

#### Heroku (Full Stack)

Create app
heroku create mindflow-app

Add database
heroku addons:create heroku-postgresql:hobby-dev

Deploy
git push heroku main

text

---

## 🐛 Troubleshooting

### Common Issues

<details>
<summary><b>❌ Backend fails to start - ModuleNotFoundError</b></summary>

**Cause:** Python dependencies not installed correctly

**Solution:**
cd backend
pip install -r requirements.txt

If still failing, try upgrading pip
pip install --upgrade pip
pip install -r requirements.txt --force-reinstall

text

</details>

<details>
<summary><b>❌ Frontend cannot connect to backend - Network Error</b></summary>

**Cause:** API address misconfigured or backend not running

**Solution:**
1. Confirm backend is running: `curl http://localhost:8000`
2. Check `VITE_API_URL` in `.env`
3. Clear browser cache and refresh
4. Verify CORS configuration

</details>

<details>
<summary><b>❌ Database error - sqlite3.OperationalError</b></summary>

**Cause:** Database file corrupted or permission issue

**Solution:**
Delete old database
rm backend/mindflow.db

Restart backend, database will be auto-created
python backend/main.py

text

</details>

<details>
<summary><b>❌ Docker container won't start</b></summary>

**Cause:** Port conflict or Docker configuration issue

**Solution:**
Check port usage
lsof -i :8000
lsof -i :5173

Stop and clean containers
docker-compose down -v

Rebuild and start
docker-compose up --build -d

View detailed logs
docker-compose logs -f backend
docker-compose logs -f frontend

text

</details>

<details>
<summary><b>❌ AI features not working</b></summary>

**Cause:** OpenAI API key not configured or invalid

**Solution:**
1. Check `OPENAI_API_KEY` in `.env` file
2. Verify API key is valid
3. Check OpenAI account balance
4. View backend logs for detailed error messages

</details>

### Debugging Tips

Backend debug mode
export LOG_LEVEL=DEBUG
python backend/main.py

View detailed SQL queries
export SQLALCHEMY_ECHO=True

Frontend debug mode
npm run dev -- --debug

Docker log tracking
docker-compose logs -f --tail=100

Inspect database contents
sqlite3 backend/mindflow.db

.tables
SELECT * FROM activities;

text

---

## 🤝 Contributing

We welcome all forms of contributions!

### How to Contribute

1. **Fork the project**
2. **Create feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit changes** (`git commit -m 'Add some AmazingFeature'`)
4. **Push to branch** (`git push origin feature/AmazingFeature`)
5. **Open Pull Request**

### Code Standards

#### Python Code

Format with Black
pip install black
black backend/

Sort imports with isort
pip install isort
isort backend/

Check with flake8
pip install flake8
flake8 backend/ --max-line-length=100

text

#### JavaScript Code

Format with Prettier
npm install --save-dev prettier
npx prettier --write frontend/src/

Check with ESLint
npm install --save-dev eslint
npx eslint frontend/src/

text

### Commit Message Convention

Use [Conventional Commits](https://www.conventionalcommits.org/) standard:

feat: add new feature
fix: fix bug
docs: update documentation
style: code formatting
refactor: code refactoring
test: add tests
chore: build tools or dependency updates

text

Examples:
feat(habits): add habit grouping feature
fix(api): fix validation error on activity creation
docs(readme): update installation instructions

text

---

## 📄 License

This project is licensed under **Apache License 2.0** - see [LICENSE](LICENSE) file for details

Copyright 2025 MindFlow Contributors

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

text
http://www.apache.org/licenses/LICENSE-2.0
Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

text

---

## 🙏 Acknowledgments

### Open Source Projects

Thanks to these excellent open source projects:

- [FastAPI](https://fastapi.tiangolo.com/) - Modern, fast Web framework
- [React](https://react.dev/) - UI building library
- [TailwindCSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Recharts](https://recharts.org/) - React-based charting library
- [SQLAlchemy](https://www.sqlalchemy.org/) - Python SQL toolkit
- [Docker](https://www.docker.com/) - Container platform

### Inspiration Sources

- [RescueTime](https://www.rescuetime.com/) - Time tracking inspiration
- [Habitica](https://habitica.com/) - Habit gamification
- [Notion](https://www.notion.so/) - Product design inspiration
- [Todoist](https://todoist.com/) - Goal management patterns

---

## 📞 Contact

### Project Maintainer

- **GitHub**: [@yourusername](https://github.com/yourusername)
- **Email**: your.email@example.com
- **Twitter**: [@yourusername](https://twitter.com/yourusername)

### Get Help

- 💬 [GitHub Discussions](https://github.com/yourusername/mindflow/discussions) - Questions and discussions
- 🐛 [GitHub Issues](https://github.com/yourusername/mindflow/issues) - Report bugs
- 📧 Email: support@mindflow.app
- 💬 Discord: [Join community](https://discord.gg/mindflow)

### Community

- [Official Website](https://mindflow.app)
- [Documentation](https://docs.mindflow.app)
- [Blog](https://blog.mindflow.app)
- [Changelog](CHANGELOG.md)

---

## 🗺️ Roadmap

### v1.0.0 (Current Version) ✅
- [x] Basic time tracking
- [x] Habit management
- [x] Goal setting
- [x] Data visualization
- [x] AI insights (optional)
- [x] Dark mode
- [x] Responsive design

### v1.1.0 (Planned) 🚧
- [ ] Pomodoro timer
- [ ] Data export (PDF/CSV)
- [ ] Notification system
- [ ] Multi-language support
- [ ] Performance optimization

### v2.0.0 (Future) 🔮
- [ ] User authentication system
- [ ] Team collaboration features
- [ ] Mobile app
- [ ] Calendar integration
- [ ] Third-party app integration
- [ ] Advanced data analytics

View full roadmap: [ROADMAP.md](ROADMAP.md)

---

## 📊 Project Stats

![GitHub stars](https://img.shields.io/github/stars/yourusername/mindflow?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/mindflow?style=social)
![GitHub watchers](https://img.shields.io/github/watchers/yourusername/mindflow?style=social)

![GitHub issues](https://img.shields.io/github/issues/yourusername/mindflow)
![GitHub pull requests](https://img.shields.io/github/issues-pr/yourusername/mindflow)
![GitHub contributors](https://img.shields.io/github/contributors/yourusername/mindflow)
![GitHub last commit](https://img.shields.io/github/last-commit/yourusername/mindflow)

---

## 📚 Related Resources

### Learning Resources

- [FastAPI Complete Tutorial](https://fastapi.tiangolo.com/tutorial/)
- [React Official Documentation](https://react.dev/learn)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Docker Getting Started Guide](https://docs.docker.com/get-started/)
- [SQLAlchemy ORM](https://docs.sqlalchemy.org/en/20/orm/)

### Related Projects

- [Time Tracking Tools Comparison](https://github.com/awesome-selfhosted/awesome-selfhosted#time-tracking)
- [Productivity Tools Collection](https://github.com/awesome-productivity/awesome-productivity)
- [Self-Hosted Applications](https://github.com/awesome-selfhosted/awesome-selfhosted)

---

<div align="center">

### ⭐ If this project helps you, please give us a Star!

**Drive growth with data. Make every day count.**

[Get Started](#-quick-start) • [View Documentation](#-project-documentation) • [Join Community](#-contact)

---

Made with ❤️ by MindFlow Contributors

© 2025 MindFlow. All rights reserved.

</div>