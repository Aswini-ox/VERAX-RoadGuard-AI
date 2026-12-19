<p align="center">
  <img src="assets/verax-readme-banner.png" alt="VERAX RoadGuard AI — Detect Risks. Understand Roads. Prevent Accidents." width="100%">
</p><h1 align="center">🚦 VERAX – RoadGuard AI</h1><h3 align="center">Detect Risks. Understand Roads. Prevent Accidents.</h3><p align="center">
  An AI-powered road safety monitoring platform for smarter, safer roads.
</p><p align="center">
  <img src="https://img.shields.io/badge/Project-Road%20Safety-1769ff?style=for-the-badge">
  <img src="https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black">
  <img src="https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi">
  <img src="https://img.shields.io/badge/Language-Python-3776AB?style=for-the-badge&logo=python&logoColor=white">
</p>🌍 About the Project
VERAX – RoadGuard AI is an interactive road safety monitoring prototype designed to bring road monitoring, vehicle information, risk visualization, and incident workflows into one platform.

It provides an operator-focused dashboard to explore camera records, review vehicle information, inspect road-risk indicators, and manage incident records.

Developed for the Road Safety Hackathon 2027 – IIT Madras.
✨ Key Features
Feature	What it does
📊 Command Centre	Central dashboard for road-safety information and risk indicators
📹 Camera Management	Explore and manage camera records
👁️ Live Vision	Video-oriented road monitoring demonstration
🚗 Vehicle Intelligence	Review vehicle categories, estimated speeds, and risk information
🗺️ Risk Intelligence Map	Explore road segments and displayed risk levels
🚨 Incident Management	Review incidents, update statuses, and add operator notes
🛣️ Road Inspection	Organize and review road-condition records
🧠 AI Insights	Explore road-safety insights in the dashboard
⚙️ Demo Control Centre	Access and manage demonstration workflows
🛠️ Technology Stack
- Frontend: React, Vite, JavaScript
- Backend: Python, FastAPI
- API communication: REST APIs
- Development tools: VS Code, Git, GitHub
🏗️ System Architecture
          User / Operator
                 |
                 v
        React + Vite Frontend
                 |
                 v
          REST API Requests
                 |
                 v
          Python FastAPI
                 |
                 v
        Application Logic
                 |
                 v
         Demonstration Data
                 |
                 v
         Dashboard Response
🚀 Getting Started
Prerequisites
- Git
- Node.js and npm
- Python 3.10 or later
1. Clone the repository
git clone https://github.com/Aswini-ox/VERAX-RoadGuard-AI.git
cd VERAX-RoadGuard-AI
2. Install frontend dependencies
cd frontend
npm install
3. Start the frontend
npm run dev
4. Start the backend
Open a second terminal and navigate to the backend folder that contains the project's requirements.txt file.
pip install -r requirements.txt
Start the FastAPI app using the entry point and command configured in the project. For example, if the backend module is main.py and the FastAPI instance is named app:
uvicorn main:app --reload
Adjust the backend folder, module name, and command if your project uses a different entry point.

📌 Current Project Status
The current version is an interactive prototype using demonstration data. Its screens and workflows demonstrate dashboard navigation, camera records, video-oriented monitoring, vehicle information, risk visualization, incident management, and road inspection.

The prototype should not be interpreted as a production live-CCTV detection system. Production computer vision, real-time CCTV feeds, live external data integrations, and persistent database services are future enhancements.
🔮 Future Enhancements
- Real-time CCTV integration
- Production-grade computer vision and vehicle detection
- Advanced accident-risk prediction
- Live weather and road-condition data
- Persistent database integration
- Real-time alerts and notifications
🎯 Project Vision
Our vision is to develop an intelligent road-safety platform that helps authorities understand road risks, improve monitoring, and make informed decisions that support safer roads.
🏆 Hackathon
Road Safety Hackathon 2027 — IIT Madras
👩‍💻 Developer
Aswini R I
- GitHub: @Aswini-ox
- Repository: VERAX-RoadGuard-AI
<p align="center">
  <b>🚦 VERAX – RoadGuard AI</b><br>
  <i>Detect Risks. Understand Roads. Prevent Accidents.</i><br>
  Building a safer tomorrow with intelligent technology. 💙
</p>
