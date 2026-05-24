# newai — Full-Stack Chat App

React (Vite) + Tailwind CSS frontend and Python FastAPI backend.

## Project structure

```
.
├── frontend/          # React (Vite for dev, nginx image for Docker/GKE)
├── backend/           # FastAPI POST /chat
├── deploy/k8s/        # Optional GKE manifests
├── docker-compose.yml
└── README.md
```

## Environments

| Stage | Frontend | Backend | URL |
|-------|----------|---------|-----|
| **Development** | `npm run dev` | `uvicorn` | http://localhost:5173 |
| **Docker** | container | container | http://localhost:3000 |
| **GCP** | VM or GKE | same stack | http://EXTERNAL_IP |

See [deploy/README.md](deploy/README.md) for GCP.

## Backend (FastAPI)

```bash
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1   # Windows
pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

**POST /chat**

```json
{ "message": "Hello" }
```

Response:

```json
{ "response": "Hi, how can I help you?" }
```

API docs: http://127.0.0.1:8000/docs

## Frontend (Vite)

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. Vite proxies `/chat` to the backend.

## Run both (local)

| Service | Command | URL |
|---------|---------|-----|
| Backend | `uvicorn main:app --reload` (from `backend/`) | http://127.0.0.1:8000 |
| Frontend | `npm run dev` (from `frontend/`) | http://localhost:5173 |

## Docker

```bash
docker compose up --build
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:8000 |

## GCP VM

```bash
docker compose -f docker-compose.yml -f docker-compose.gcp.yml up -d --build
```

Open `http://YOUR_VM_EXTERNAL_IP:3000` (firewall: allow TCP 3000).
