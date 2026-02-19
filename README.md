# **Voice Interview Coach - AI-Powered Interview Preparation Platform**

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.109-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3.11+-blue?logo=python)](https://www.python.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)

## **📖 Overview**

**Voice Interview Coach** is an advanced AI-powered interview preparation platform that evaluates candidates through voice-based technical interviews. The system uses cutting-edge speech recognition, natural language processing, and adaptive questioning to provide real-time feedback and comprehensive performance analysis.

### **✨ Key Features**

- 🎯 **Adaptive Technical Interviews** - AI adjusts difficulty based on your skill level
- 🎙️ **Voice-Based Interaction** - Natural conversation with AI interviewer
- 📄 **Smart Resume Parsing** - Automatic skill extraction and role matching
- 📊 **Real-Time Performance Analytics** - Detailed feedback on clarity, confidence, and structure
- 🔐 **Secure Authentication** - JWT-based user authentication
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile
- 🌐 **Multi-Language Support** - English, Tamil, and Tanglish support

---

## **🚀 Tech Stack**

### **Frontend**
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **UI Components**: Custom components with Lucide Icons
- **File Upload**: React Dropzone

### **Backend**
- **Framework**: FastAPI
- **Language**: Python 3.11+
- **Database**: SQLite (Development) / PostgreSQL (Production)
- **ORM**: SQLAlchemy
- **Cache**: Redis
- **Authentication**: JWT (python-jose)

### **AI & Voice Services**
- **LLM**: OpenAI GPT-4o-mini
- **Speech-to-Text**: Deepgram
- **Text-to-Speech**: Sarvam AI (Tamil) / ElevenLabs (English)

---

## **📦 Installation & Setup**

### **Prerequisites**

- **Node.js** 18+ and npm
- **Python** 3.11+
- **Redis** server
- **Git**

### **1. Clone the Repository**

```bash
git clone https://github.com/yourusername/voice-interview-coach.git
cd voice-interview-coach
```

### **2. Backend Setup**

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file (see Environment Variables section)
cp .env.example .env
```

### **3. Frontend Setup**

```bash
cd ../apps/web

# Install dependencies
npm install

# Create .env.local file (see Environment Variables section)
cp .env.example .env.local
```

---

## **🔐 Environment Variables**

### **Backend (.env)**

```env
# Database
DATABASE_URL="sqlite:///./test.db"
# For production: DATABASE_URL="postgresql://user:password@localhost:5432/dbname"

# Redis
REDIS_HOST="localhost"
REDIS_PORT=6379

# Security
JWT_SECRET_KEY="your-super-secret-key-change-in-production"

# AI Services
OPENAI_API_KEY="sk-your-openai-key"
DEEPGRAM_API_KEY="your-deepgram-key"
SARVAM_API_KEY="your-sarvam-key"
ELEVENLABS_API_KEY="your-elevenlabs-key"
ELEVENLABS_VOICE_ID="your-voice-id"
```

### **Frontend (apps/web/.env.local)**

```env
# Supabase (if using)
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"

# API URL
NEXT_PUBLIC_API_URL="http://localhost:8000"
```

---

## **🏃 Running the Application**

### **Start Backend**

```bash
cd backend

# Activate venv if not already active
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate

# Start FastAPI server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Backend will run at**: http://localhost:8000  
**API Docs**: http://localhost:8000/docs

### **Start Frontend**

```bash
cd apps/web

# Start Next.js development server
npm run dev
```

**Frontend will run at**: http://localhost:3000

---

## **📂 Project Structure**

```
voice-interview-coach/
├── apps/
│   └── web/                          # Next.js Frontend
│       ├── app/                      # App Router pages
│       │   ├── (auth)/               # Authentication pages
│       │   ├── (onboarding)/         # Onboarding flow
│       │   ├── (stage)/              # Interview stages
│       │   ├── (analytics)/          # Dashboard & analytics
│       │   ├── layout.tsx
│       │   └── page.tsx              # Landing page
│       ├── components/
│       │   ├── layout/               # Layout components
│       │   ├── shared/               # Reusable components
│       │   └── ui/                   # UI primitives
│       ├── hooks/                    # Custom React hooks
│       ├── lib/                      # Utilities & configs
│       ├── store/                    # Zustand stores
│       ├── styles/                   # Global styles
│       └── tailwind.config.ts
│
├── backend/
│   ├── app/
│   │   ├── api/                      # FastAPI routers
│   │   │   ├── auth.py
│   │   │   ├── user.py
│   │   │   ├── resume.py
│   │   │   ├── diagnostic.py
│   │   │   └── interview.py
│   │   ├── core/                     # Core configurations
│   │   ├── db/                       # Database setup
│   │   ├── models/                   # SQLAlchemy models
│   │   ├── schemas/                  # Pydantic schemas
│   │   └── services/                 # Business logic
│   │       ├── ai_engine.py
│   │       ├── voice_engine.py
│   │       ├── mcq_engine.py
│   │       └── resume_parser.py
│   ├── uploads/                      # File uploads
│   ├── requirements.txt
│   └── .env
│
└── README.md
```

---

## **🔧 Development Workflow**

### **User Journey**

1. **Landing Page** → User explores features
2. **Authentication** → Sign up / Login
3. **Resume Upload** → Upload PDF resume for skill extraction
4. **Role Selection** → Choose target job role
5. **Technical Diagnostic** → Complete MCQ assessment
6. **Voice Interview** → AI-powered voice interview session
7. **Analytics Dashboard** → View performance metrics and feedback

### **Key Components**

#### **Frontend Components**
- `ConsoleShell` - Main layout wrapper with navigation
- `HomeNav` - Floating navigation bar
- `AppSidebar` - Sidebar navigation (desktop/mobile)
- `NeuralButton` - Custom button component with animations
- `GhostGlass` - Glassmorphism card component
- `StatusOrb` - Animated status indicator

#### **Backend Services**
- **AIEngine** - Generates interview questions and evaluations
- **VoiceEngine** - Handles STT/TTS operations
- **MCQEngine** - Manages technical diagnostic questions
- **ResumeParser** - Extracts skills from resumes

---

## **📡 API Endpoints**

### **Authentication**
- `POST /api/v1/auth/signup` - Register new user
- `POST /api/v1/auth/login` - Login user

### **User Profile**
- `POST /api/v1/user/profile` - Create/update profile

### **Resume**
- `POST /api/v1/resume/upload` - Upload resume

### **Diagnostic**
- `GET /api/v1/diagnostic/start` - Start MCQ test
- `POST /api/v1/diagnostic/submit` - Submit answers

### **Interview**
- `POST /api/v1/interview/start` - Start voice interview
- `POST /api/v1/interview/{session_id}/respond` - Send audio response
- `POST /api/v1/interview/{session_id}/end` - End interview

---

## **🧪 Testing**

### **Backend Tests**

```bash
cd backend
pytest
```

### **Frontend Tests**

```bash
cd apps/web
npm test
```

---

## **🚢 Deployment**

### **Frontend (Vercel)**

```bash
cd apps/web
npm run build
vercel deploy
```

### **Backend (Railway/Render)**

```bash
cd backend
# Push to GitHub and connect to Railway/Render
# Ensure environment variables are set
```

---

## **⚠️ Important Notes**

### **Development Mode**
- The app uses `FORCE_UNLOCK = true` in navigation components for development
- This bypasses progression locks for testing
- Set to `false` in production

### **Database Migrations**
- Currently using `Base.metadata.create_all()` (dev only)
- For production, implement Alembic migrations:
```bash
alembic init alembic
alembic revision --autogenerate -m "Initial migration"
alembic upgrade head
```

### **File Uploads**
- Resumes are stored in `backend/uploads/resumes/`
- Configure cloud storage (S3/Supabase) for production

---

## **️ Troubleshooting**

### **Common Issues**

**1. Redis Connection Error**
```bash
# Ensure Redis is running
redis-server
# Or check Redis connection
redis-cli ping
```

**2. Port Already in Use**
```bash
# Kill process on port 8000 (backend)
# Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:8000 | xargs kill -9
```

**3. Missing Environment Variables**
- Check `.env` files exist in both `backend/` and `apps/web/`
- Ensure all API keys are valid

**4. Database Errors**
```bash
# Delete test.db and restart
cd backend
rm test.db
uvicorn app.main:app --reload
```

---

## **📝 To-Do / Future Enhancements**

- [ ] Implement WebSocket for real-time voice streaming
- [ ] Add Alembic database migrations
- [ ] Integrate cloud storage (AWS S3/Supabase Storage)
- [ ] Add comprehensive unit tests
- [ ] Implement rate limiting with Redis
- [ ] Add email verification
- [ ] Multi-tenant support
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)

---

## **🤝 Contributing**

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## **📄 License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## **👨‍💻 Author**

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

---

## **🙏 Acknowledgments**

- **Next.js Team** - For the amazing React framework
- **FastAPI Team** - For the high-performance Python framework
- **OpenAI** - For GPT models
- **Deepgram** - For speech-to-text API
- **Sarvam AI** - For Indian language TTS
- **ElevenLabs** - For premium voice synthesis

---

## **📞 Support**

For issues and questions:
- Open an issue on GitHub
- Email: support@voiceinterviewcoach.com

---

**Built with ❤️ for better interview preparation**