# Adbrew Full-Stack TODO Application

A production-ready full-stack TODO application built using **React (Hooks)**, **Django REST Framework**, **MongoDB**, and **Docker**.

---

## 🏗 Architecture Overview

The application follows a clean 3-container setup managed via Docker Compose:

- **Frontend (`app`)**: React development server running on `http://localhost:3000`. Built using modern **React Hooks** (`useState`, `useEffect`, `useCallback`), modular components, custom hooks, and zero class components.
- **Backend (`api`)**: Django REST API backend running on `http://localhost:8000`. Built using a 3-layer architecture:
  - **`views.py`**: Thin HTTP controller handling request parsing, response formatting, and status codes.
  - **`services.py`**: Business logic layer managing validation and payload processing.
  - **`repository.py`**: Data access layer managing raw PyMongo queries to MongoDB.
- **Database (`mongo`)**: MongoDB instance running on port `27017` as the sole persistence engine.

---

## 🚀 Quick Start Guide

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

### 1. Set Environment Variable
In your terminal, navigate to the project root directory and export the codebase path:
```bash
export ADBREW_CODEBASE_PATH="$(pwd)/src"
```

### 2. Build & Start Containers
Build the Docker images:
```bash
docker-compose build
```

Start all 3 containers in detached mode:
```bash
docker-compose up -d
```

### 3. Verify Setup
Check running containers:
```bash
docker ps
```

Access the application:
- **React Frontend**: `http://localhost:3000`
- **Django API Endpoint**: `http://localhost:8000/todos/`

---

## 📡 API Reference

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| `GET` | `/todos/` | Retrieve all todo items from MongoDB | None | `[{"description": "Learn Docker"}]` |
| `POST` | `/todos/` | Create a new todo item in MongoDB | `{"description": "Buy groceries"}` | `{"description": "Buy groceries"}` |

---

## 🛠 Project Structure

```
.
├── Dockerfile              # Container image definition for API and React App
├── docker-compose.yml      # Multi-container service orchestrator
└── src/
    ├── app/                # React Frontend Application
    │   └── src/
    │       ├── api/        # Centralized API fetch helper
    │       ├── components/ # React components (TodoForm, TodoList, TodoItem)
    │       ├── hooks/      # Custom React hooks (useTodos)
    │       ├── App.js      # App composition root
    │       └── App.css     # Styling
    └── rest/               # Django REST API Backend
        └── rest/
            ├── repository.py # MongoDB PyMongo data access
            ├── services.py   # Business logic & validation
            ├── views.py      # Thin DRF API views
            ├── settings.py   # Django configuration
            └── urls.py       # URL routing
```

---

## 🛠 Helpful Commands

- **View container logs**:
  ```bash
  docker logs -f app
  docker logs -f api
  ```
- **Stop containers**:
  ```bash
  docker-compose down
  ```
