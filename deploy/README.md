# Deploying newai on GCP (no auth)

## Architecture

```
Browser ──► http://EXTERNAL_IP[:3000]
              └── frontend (nginx) ──► backend:8000
                    POST /chat only
```

| Stage | URL |
|-------|-----|
| Vite dev | http://localhost:5173 |
| Docker local | http://localhost:3000 |
| GCP VM | http://VM_EXTERNAL_IP:3000 |
| GKE LoadBalancer | http://LB_EXTERNAL_IP |

## GCP VM + Docker

```bash
docker compose -f docker-compose.yml -f docker-compose.gcp.yml up -d --build
```

Allow firewall TCP **3000**.

## GKE

```bash
kubectl apply -f deploy/k8s/backend-deployment.yaml
kubectl apply -f deploy/k8s/frontend-deployment.yaml
kubectl get svc frontend   # wait for EXTERNAL-IP
```

Open `http://EXTERNAL-IP` (port 80).

## Build and push images

```bash
export PROJECT_ID=your-gcp-project
export REGION=us-central1
export REPO=newai

docker build -t ${REGION}-docker.pkg.dev/${PROJECT_ID}/${REPO}/newai-backend:latest ./backend
docker build -t ${REGION}-docker.pkg.dev/${PROJECT_ID}/${REPO}/newai-frontend:latest ./frontend
docker push ${REGION}-docker.pkg.dev/${PROJECT_ID}/${REPO}/newai-backend:latest
docker push ${REGION}-docker.pkg.dev/${PROJECT_ID}/${REPO}/newai-frontend:latest
```

Update image names in `deploy/k8s/*-deployment.yaml`.
