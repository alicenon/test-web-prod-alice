# 1. Usamos una imagen de Python ligera (slim) para ahorrar RAM y espacio
FROM python:3.13-slim

# 2. Evitamos que Python genere archivos .pyc y forzamos logs en tiempo real
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# 3. Establecemos el directorio de trabajo dentro del contenedor
WORKDIR /app

# 4. Instalamos dependencias del sistema necesarias (si usas alguna librería de compilación)
# Si tu backend es muy simple, puedes saltarte este paso para ahorrar espacio
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# 5. Copiamos solo el archivo de requerimientos primero para aprovechar la caché de Docker
COPY requirements.txt .

# 6. Instalamos las librerías de Python
RUN pip install --no-cache-dir -r requirements.txt

# 7. Copiamos el resto del código del backend
COPY . .

# 8. Exponemos el puerto que usa FastAPI
EXPOSE 8000

# 9. Comando para arrancar la app usando Uvicorn
# Usamos 0.0.0.0 para que sea accesible desde fuera del contenedor
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]