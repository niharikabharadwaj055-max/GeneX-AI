

# Stage 1: Build React frontend
FROM node:22-alpine AS frontend-build

WORKDIR /app/frontend

COPY frontend/package.json ./
COPY frontend/package-lock.json ./
RUN npm install --include=dev

COPY frontend/ ./
RUN npm run build

# Stage 2: Python application
FROM python:3.12-slim
WORKDIR /app

COPY backend/ ./backend/
COPY sample_data/ ./sample_data/

COPY --from=frontend-build /app/frontend/dist ./frontend/dist

ENV HOST=0.0.0.0
ENV PYTHONUNBUFFERED=1

EXPOSE 10000

CMD ["python", "backend/server.py"]
