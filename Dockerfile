

# Stage 1: Build React frontend
FROM node:22-alpine AS frontend-build

WORKDIR /app/frontend

COPY frontend/package.json ./
RUN npm install

COPY frontend/ ./
RUN npm run build

# Stage 2: Python application
FROM python:3.12-slim

WORKDIR /app

# Copy backend
COPY backend/ ./backend/

# Copy sample data
COPY sample_data/ ./sample_data/

# Copy React production build
COPY --from=frontend-build /app/frontend/dist ./frontend/dist

# Python server listens on Render's assigned port
ENV HOST=0.0.0.0
ENV PYTHONUNBUFFERED=1

EXPOSE 10000

CMD ["python", "backend/server.py"]
