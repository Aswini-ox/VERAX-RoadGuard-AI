# 🚦 VERAX – RoadGuard AI

<p align="center">
  <img src="assets/verax-readme-banner.png" alt="VERAX RoadGuard AI Banner" width="100%">
</p>

<h2 align="center">🚀 Detect Risks. Understand Roads. Prevent Accidents.</h2>

<p align="center">
  An AI-powered road safety monitoring platform for smarter and safer roads.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Project-Road%20Safety-blue?style=for-the-badge" alt="Road Safety">
  <img src="https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi" alt="FastAPI">
  <img src="https://img.shields.io/badge/Language-Python-yellow?style=for-the-badge&logo=python" alt="Python">
</p>

---

## 🌍 1. About the Project

VERAX – RoadGuard AI is an intelligent road safety monitoring platform designed to help identify potential road risks, monitor vehicle activity, visualize high-risk road segments, and support incident management.

Our goal is to bring road monitoring and safety intelligence together through one interactive platform.

🏆 Developed for **Road Safety Hackathon 2027 – IIT Madras**.

## 🎯 2. Problem Statement

Road safety is an important challenge. Monitoring road conditions, identifying potential risks, reviewing vehicle activity, and managing incidents can involve multiple disconnected processes.

VERAX aims to bring these activities into a centralized platform, helping operators explore road-safety information and manage monitoring workflows more conveniently.

## 💡 3. Our Solution

VERAX provides an interactive road-safety monitoring environment with multiple modules:

- Centralized dashboard
- Camera management
- Video-oriented monitoring
- Vehicle intelligence
- Risk intelligence map
- Incident management
- Road inspection
- AI insights

The platform is designed to support better road-risk awareness and organized incident workflows.

## ✨ 4. Key Features

| Feature | Description |
|---|---|
| 📊 Command Centre Dashboard | Centralized road safety dashboard with monitoring information and risk indicators. |
| 📹 Camera Management | Manage and explore camera records. |
| 👁️ Live Vision | Video-based road monitoring demonstration interface. |
| 🚗 Vehicle Intelligence | View vehicle categories, estimated speeds, and risk information. |
| 🗺️ Risk Intelligence Map | Explore road segments and displayed risk indicators. |
| 🚨 Incident Management | Review incidents, update their status, and add operator notes. |
| 🛣️ Road Inspection | Organize and review road-condition records. |
| 🧠 AI Insights | Explore road safety insights through the dashboard. |
| ⚙️ Demo Control Centre | Access and manage demonstration workflows. |
| 🗂️ Data Sources | Explore the data-source information presented in the prototype. |

## 🛠️ 5. Technology Stack

### Frontend
- React
- Vite
- JavaScript
- HTML5
- CSS3

### Backend
- Python
- FastAPI
- REST API

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,vite,js,html,css,python,fastapi,git,github,vscode" alt="Technology Stack">
</p>

## 🏗️ 6. System Architecture

```text
              USER / OPERATOR
                     |
                     ▼
             REACT + VITE
                FRONTEND
                     |
                     ▼
                REST API
                     |
                     ▼
              PYTHON FASTAPI
                 BACKEND
                     |
                     ▼
              APPLICATION LOGIC
                     |
                     ▼
              DEMONSTRATION DATA
                     |
                     ▼
              STRUCTURED RESPONSE
                     |
                     ▼
              DASHBOARD DISPLAY
```

### Architecture Explanation

1. The user interacts with the React frontend.
2. The frontend sends API requests to the backend.
3. FastAPI processes the supported application requests.
4. The backend returns structured information.
5. The frontend displays the information through dashboard modules.

## 🚀 7. Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Python 3.10+
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Aswini-ox/VERAX-RoadGuard-AI.git
cd VERAX-RoadGuard-AI
```

### Step 2: Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Step 3: Run the Frontend

```bash
npm run dev
```

Open the local development URL displayed in the terminal.

### Step 4: Run the Backend

Open another terminal and navigate to the backend folder containing `requirements.txt`.

```bash
pip install -r requirements.txt
```

Start the backend using the actual entry point configured in the project.

For example, if the application uses `main.py` and an instance named `app`:

```bash
uvicorn main:app --reload
```

## 📸 8. Application Screenshots

The following screenshots can be added to showcase the actual application:

- Command Centre Dashboard
- Camera Management
- Live Vision
- Vehicle Intelligence
- Risk Intelligence Map
- Incident Management
- Road Inspection
- AI Insights

Place screenshots inside:

`assets/screenshots/`

Example Markdown:

```markdown
![VERAX Dashboard](assets/screenshots/dashboard.png)
```

## 🎬 9. Project Demonstration

A demonstration video can showcase:

- Project introduction
- Dashboard overview
- Camera monitoring interface
- Vehicle information
- Risk intelligence map
- Incident management
- Road inspection
- System architecture

Demo video: Add your public video link here.

## 📌 10. Current Project Status

The current version is an interactive prototype using demonstration data.

It demonstrates dashboard navigation, camera records, video-oriented monitoring, vehicle information, risk visualization, incident workflows, and road inspection.

The following features are future development goals and should not be considered fully operational in the current prototype:

- Real-time CCTV integration
- Production-grade YOLO or other computer-vision detection
- Real-time vehicle tracking
- Live weather integration
- Persistent production database
- Operational emergency alerts

## 🔮 11. Future Enhancements

1. Real-time CCTV camera integration.
2. Advanced AI-based vehicle detection.
3. Accident-risk prediction.
4. Vehicle tracking and traffic analysis.
5. Live weather and road-condition monitoring.
6. Persistent database integration.
7. Real-time notifications and alerts.
8. Role-based access control.
9. Cloud deployment and scalability.

## 🌱 12. Expected Impact

VERAX aims to support road-safety teams by bringing relevant road information and incident workflows into one organized platform.

The long-term vision is to help operators understand potential road risks, review information more efficiently, and support informed road-safety decisions.

## 🏆 13. Hackathon Details

**Event:** Road Safety Hackathon 2027

**Institution:** IIT Madras

**Project:** VERAX – RoadGuard AI

**Tagline:** Detect Risks. Understand Roads. Prevent Accidents.

## 👩‍💻 14. Developer Information

**Developer:** Aswini R I

**GitHub:** https://github.com/Aswini-ox

**Project Repository:**
https://github.com/Aswini-ox/VERAX-RoadGuard-AI

## 🔐 15. Security

- Never upload API keys or passwords.
- Keep `.env` files private.
- Do not expose private camera credentials.
- Use `.gitignore` to exclude sensitive files and unnecessary dependencies.

## 📄 16. License

A license can be added when the project owner chooses the appropriate reuse and distribution terms.

---

<p align="center">
  <h2>🚦 VERAX – RoadGuard AI</h2>
  <h3>Detect Risks. Understand Roads. Prevent Accidents.</h3>
  <b>Building a safer tomorrow with intelligent technology. 💙</b>
</p>
