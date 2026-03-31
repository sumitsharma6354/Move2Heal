# Move2Heal: AI-Powered Personalized Rehabilitation Planner

**Move2Heal** is a professional rehabilitation platform that uses GenAI and Machine Learning to create personalized recovery plans for patients. It provides a clinical portal for doctors to monitor progress and manage patient care.

## 🚀 Key Features

- **AI-Powered Planning**: Tailored exercises generated via LangChain and Groq.
- **Recovery Analytics**: Progress tracking and recovery prediction using XGBoost/scikit-learn.
- **Clinical Portal**: A dedicated interface for doctors to manage patients and override plans.
- **Interactive Check-ins**: weekly patient logs for pain, mobility, and exercise completion.
- **Premium UI/UX**: Built with React, Tailwind CSS, and Framer Motion.

---

## 🏗️ Project Structure

```text
move2heal-plan-generator/
├── backend/    # FastAPI, SQLAlchemy, ML Models, GenAI logic
│   └── scripts/ # Development and database seeding scripts
└── frontend/   # React (Vite), Tailwind CSS, Framer Motion
```

---

## 🛠️ Setup Instructions

### Prerequisites
- **Python 3.9+**
- **Node.js 18+**
- **Groq API Key** (Add to `backend/.env`)

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment and install dependencies:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```
3. Set up your environment variables in `.env`:
   ```env
   GROQ_API_KEY="your_api_key_here"
   ```
4. Run the backend server:
   ```bash
   python main.py
   ```
   The API will be available at `http://localhost:8000`.

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

---

## 🐳 Docker Deployment

Alternatively, you can run the entire stack using Docker Compose:

1. In the root directory, run:
   ```bash
   docker-compose up -d --build
   ```
2. Access the frontend at `http://localhost:5173` and the backend at `http://localhost:8000`.

---

## 📄 License
This project is for educational/clinical demonstration purposes.
