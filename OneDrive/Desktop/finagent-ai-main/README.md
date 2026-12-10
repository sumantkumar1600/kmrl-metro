# 💰 FinAgent AI

**FinAgent AI** is an intelligent personal finance and expense intelligence platform. It empowers users to visualize their financial habits, track cashflow, and ask open-ended questions about their spending using natural language powered by **Google Gemini**.

---

### 🌐 Live Deployment Links
* **Live Frontend Web App:** [https://finagent-ui-8j4s.onrender.com](https://finagent-ui-8j4s.onrender.com)
* **Live Backend API Service:** [https://finagent-backend-szan.onrender.com](https://finagent-backend-szan.onrender.com)

---

## ✨ Key Functionalities

* 💬 **Conversational Financial Assistant:** Ask questions in plain English (e.g., *"How much did I spend on dining out last month?"* or *"Compare my expenses between August and September"*) and receive instant, grounded responses.
* 🎯 **Hallucination-Free Analytics Engine:** Financial calculations (totals, cashflow, category comparisons) are calculated deterministically via database aggregation pipelines, ensuring **0% calculation errors**. The LLM is strictly reserved for qualitative summaries and conversational reasoning.
* 📊 **Interactive Analytics Dashboard:** Real-time visual tracking of income, expenses, net cashflow, and category distributions using dynamic, interactive charts.
* 🔄 **Subscription & Recurring Charge Detection:** Automatically identifies recurring billing patterns, monthly subscriptions, and frequency indicators across transactions.
* 📁 **CSV Statement Ingestion:** Upload bank and credit card CSV statements with automated schema normalization, deduplication, and parsing.
* 🔐 **Secure Multi-Tenant Architecture:** Stateful user authentication with stateless JWT tokens (`rest_framework_simplejwt`), guaranteeing strict data isolation across accounts.
* ⚡ **Multi-Tier Caching:** Client-side cache via TanStack React Query and backend hashed response caching to ensure minimal latency and zero redundant API overhead.

---

## 💻 Tech Stack

### Frontend
* [React 19](https://react.dev/) — Declarative UI library
* [Vite](https://vitejs.dev/) — Fast next-generation frontend build tool
* [Tailwind CSS](https://tailwindcss.com/) — Utility-first styling framework
* [Zustand](https://zustand-demo.pmnd.rs/) — Minimalist client state management
* [TanStack React Query](https://tanstack.com/query) — Asynchronous state management, caching, and data synchronization
* [Recharts](https://recharts.org/) — Composable SVG charting library for React
* [Lucide React](https://lucide.dev/) — Clean, consistent UI icon library

### Backend
* [Python 3.11](https://www.python.org/) — Modern Python environment
* [Django 5](https://www.djangoproject.com/) & [Django REST Framework](https://www.django-rest-framework.org/) — Enterprise-grade REST API backend
* [SimpleJWT](https://django-rest-framework-simplejwt.readthedocs.io/) — Secure JSON Web Token authentication
* [PyMongo](https://pymongo.readthedocs.io/) — High-performance MongoDB driver and aggregation framework
* [Gunicorn](https://gunicorn.org/) — Production WSGI HTTP server

### Databases
* [MongoDB Atlas](https://www.mongodb.com/atlas) — Document store for high-throughput transaction indexing and analytical aggregations
* [PostgreSQL (Neon)](https://neon.tech/) / [SQLite](https://www.sqlite.org/) — Relational storage for user accounts, credentials, and ACID-compliant authentication

### AI & DevOps
* [Google GenAI SDK](https://ai.google.dev/) (`gemini-3.5-flash`) — Grounded conversational intelligence
* [Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/) — Containerized service orchestration
* [Render](https://render.com/) — Cloud deployment (Edge Static Site CDN + Dockerized Web Service)
* [GitHub Actions](https://github.com/features/actions) — Automated CI/CD deployment pipelines

---

## 🚀 Getting Started Locally

### Option A: Running with Docker (Recommended)

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/finagent-ai.git
   cd finagent-ai
   ```

2. Create your environment file `backend/.env`:
   ```env
   SECRET_KEY=your_django_secret_key
   DEBUG=true
   ALLOWED_HOSTS=localhost,127.0.0.1
   MONGO_URI=mongodb://mongodb:27017
   GEMINI_API_KEY=your_gemini_api_key
   GEMINI_MODEL=gemini-3.5-flash
   ```

3. Build and launch all containers:
   ```bash
   docker-compose up --build -d
   ```

4. Access the applications:
   * **Frontend UI:** [http://localhost:80](http://localhost:80)
   * **Backend API:** [http://localhost:8000/api/v1/](http://localhost:8000/api/v1/)

---

### Option B: Manual Setup

#### 1. Backend Setup
```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8000
```

#### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The frontend will start at [http://localhost:5173](http://localhost:5173).

---

## 📡 API Endpoints Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register/` | Register a new user account |
| `POST` | `/api/v1/auth/login/` | Authenticate and obtain JWT access & refresh tokens |
| `POST` | `/api/v1/ask/` | Submit natural-language financial queries (Query Router) |
| `GET` | `/api/v1/analytics/overview/` | Retrieve financial summary & KPI metrics |
| `GET` | `/api/v1/analytics/cashflow/` | Monthly income, expense, and net balance breakdown |
| `GET` | `/api/v1/analytics/subscriptions/` | Detect recurring subscriptions |
| `POST` | `/api/v1/upload/` | Upload and parse transaction CSV statements |
| `GET` | `/api/v1/history/` | Fetch recent user questions and query logs |

---

## 🛡️ License
Distributed under the MIT License.
