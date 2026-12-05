# 🌌 Galaxy Study | Generador de Rutinas de Estudio y Flashcards

**Transformando información en conocimiento.**

Galaxy Study es una plataforma de aprendizaje asistida por inteligencia artificial, desarrollada con **FastAPI, React y Google Gemini**.

Su objetivo es transformar textos académicos y apuntes de estudio en recursos de aprendizaje organizados, facilitando la comprensión de contenidos y la planificación del tiempo de estudio.

---

## 📚 Funcionalidades principales

A partir del contenido proporcionado por el estudiante, Galaxy Study genera:

- **Resumen ejecutivo:** síntesis de las ideas y conceptos más importantes.
- **Preguntas y respuestas:** exactamente cinco preguntas de repaso con sus respectivas respuestas.
- **Rutina de estudio:** planificación organizada según el tiempo disponible y el nivel de dificultad.
- **Flashcards:** exactamente cinco tarjetas de estudio relacionadas con el contenido generado.

La plataforma incorpora una interfaz web que permite introducir apuntes, configurar los parámetros de estudio y consultar los resultados generados mediante inteligencia artificial.

## 🛠️ Tecnologías utilizadas

| Tecnología | Función |
|---|---|
| Python 3.13 | Lenguaje principal del backend |
| FastAPI | Desarrollo de la API REST |
| Uvicorn | Servidor ASGI |
| Pydantic | Validación de datos y respuestas |
| HTTPX | Comunicación HTTP asíncrona |
| Google Gemini | Generación de contenido mediante IA |
| python-dotenv | Gestión de variables de entorno |
| React | Desarrollo de la interfaz web |
| Vite | Herramienta de desarrollo del frontend |
| CSS | Diseño y animaciones de la interfaz |
| Docker | Contenerización del backend |
| Git y GitHub | Control de versiones |

## 🏗️ Arquitectura del proyecto

El proyecto está organizado en dos componentes principales:

- **Backend:** gestiona las solicitudes, valida los datos y se comunica con Google Gemini.
- **Frontend:** proporciona la interfaz para introducir información y visualizar los resultados.

### Estructura de directorios

```text
Galaxy-Study/
│
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── schemas.py
│   └── ai_service.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── .dockerignore
├── .env.example
├── .gitignore
├── Dockerfile
├── requirements.txt
└── README.md
```

### Responsabilidad de los componentes

| Archivo | Responsabilidad |
|---|---|
| `app/main.py` | Configuración de FastAPI y definición de endpoints. |
| `app/schemas.py` | Modelos Pydantic y validación de solicitudes y respuestas. |
| `app/ai_service.py` | Comunicación con Gemini, generación de contenido y manejo de errores. |
| `frontend/src/App.jsx` | Componente principal e interacción de la interfaz. |
| `frontend/src/App.css` | Estilos y animaciones de la aplicación. |
| `frontend/src/index.css` | Estilos globales. |
| `frontend/vite.config.js` | Configuración de Vite y proxy hacia el backend. |
| `requirements.txt` | Dependencias del backend. |
| `frontend/package.json` | Dependencias y scripts del frontend. |
| `Dockerfile` | Instrucciones para construir la imagen del backend. |
| `.env.example` | Plantilla de configuración de variables de entorno. |

---

## ⚙️ Instalación y configuración

### Requisitos previos

Para ejecutar el proyecto se necesita:

- Python 3.13.
- Node.js y npm.
- Git.
- Una clave de API de Google Gemini.
- Docker Desktop, si se desea ejecutar el backend mediante contenedor.

### 1. Clonar el repositorio

```bash
git clone https://github.com/Heracles0710/Generador-de-Rutinas-de-Estudio-y-Flashcards.git

cd Generador-de-Rutinas-de-Estudio-y-Flashcards
```

### 2. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto, tomando como referencia `.env.example`.

Contenido:

```env
GEMINI_API_KEY=TU_API_KEY
GEMINI_MODEL=gemini-3.5-flash-lite
```

**Importante:** reemplazar `TU_API_KEY` por una clave válida de Google Gemini.

La clave es privada y nunca debe compartirse ni subirse al repositorio.

El archivo `.gitignore` excluye `.env` para evitar que las credenciales sean publicadas accidentalmente.

### 3. Configurar el backend

Crear el entorno virtual:

```powershell
py -3.13 -m venv .venv
```

Activarlo en Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Instalar las dependencias:

```powershell
pip install -r requirements.txt
```

### 4. Ejecutar el backend localmente

Desde la raíz del proyecto, con el entorno virtual activado:

```powershell
python -m uvicorn app.main:app --reload
```

El backend estará disponible en:

- API: http://localhost:8000
- Documentación Swagger: http://localhost:8000/docs
- OpenAPI: http://localhost:8000/openapi.json

### 5. Configurar y ejecutar el frontend

Abrir una segunda terminal y entrar en la carpeta del frontend:

```powershell
cd frontend
```

Instalar las dependencias utilizando el archivo de bloqueo:

```powershell
npm ci
```

Iniciar el servidor de desarrollo:

```powershell
npm run dev
```

La interfaz web estará disponible en:

http://localhost:5173

**Importante:** para la ejecución local, el backend y el frontend deben permanecer activos simultáneamente en terminales separadas.

### Comunicación entre frontend y backend

El frontend utiliza el prefijo `/api` para comunicarse con FastAPI.

Vite tiene configurado un proxy que redirige las solicitudes al backend:

```text
Frontend (React + Vite)
        |
        | /api/generate
        v
Proxy de Vite
        |
        | http://127.0.0.1:8000/generate
        v
Backend (FastAPI)
        |
        v
Google Gemini
```

Esta configuración permite que el frontend se comunique con el backend durante el desarrollo sin tener que exponer directamente la dirección de la API en el código de la interfaz.

---

## 🔌 Endpoints de la API

La API dispone de los siguientes endpoints:

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Información general de Galaxy Study. |
| GET | `/health` | Comprobación del estado del servicio. |
| POST | `/generate` | Generación de material de estudio mediante IA. |

### POST `/generate`

Este endpoint recibe el contenido académico y los parámetros de personalización.

**Ejemplo de solicitud:**

```json
{
  "content": "La fotosíntesis es el proceso mediante el cual las plantas transforman la energía luminosa en energía química. Ocurre principalmente en los cloroplastos y utiliza agua y dióxido de carbono para producir glucosa y oxígeno.",
  "subject": "Biología",
  "study_time_minutes": 60,
  "difficulty": "intermedio"
}
```

### Parámetros de entrada

| Parámetro | Tipo | Descripción |
|---|---|---|
| `content` | String | Texto académico de entre 50 y 30.000 caracteres. |
| `subject` | String / null | Asignatura o tema de estudio. Opcional. |
| `study_time_minutes` | Integer | Tiempo disponible, entre 15 y 480 minutos. Valor predeterminado: 60. |
| `difficulty` | String | Nivel de dificultad: `principiante`, `intermedio` o `avanzado`. Valor predeterminado: `intermedio`. |

### Estructura de la respuesta

La API devuelve un objeto JSON con cuatro componentes:

1. `summary`: resumen ejecutivo del material.
2. `questions`: lista de exactamente cinco preguntas con sus respuestas.
3. `routine`: rutina de estudio organizada en bloques de actividades.
4. `flashcards`: lista de exactamente cinco tarjetas de estudio.

### Validaciones

Los modelos Pydantic verifican que:

- El contenido tenga una longitud válida.
- Los campos obligatorios estén presentes.
- La dificultad corresponda a uno de los valores permitidos.
- Se generen exactamente cinco preguntas.
- Se generen exactamente cinco flashcards.
- La duración total de la rutina coincida con la suma de los bloques.
- Las tarjetas estén relacionadas con números de pregunta válidos.

Las solicitudes que no cumplen las condiciones reciben un error HTTP 422.

---

## 🤖 Integración con Google Gemini

Galaxy Study utiliza la API Interactions de Google Gemini para analizar el contenido académico y generar los recursos de aprendizaje.

La comunicación con el servicio externo se realiza mediante HTTPX de forma asíncrona.

La integración contempla:

- Configuración mediante variables de entorno.
- Ingeniería de prompts para obtener respuestas estructuradas.
- Validación de las respuestas mediante Pydantic.
- Control de errores HTTP.
- Manejo de problemas de conexión y tiempos de espera.
- Reintentos automáticos ante determinados errores temporales del proveedor.

Los errores del servicio externo se gestionan de forma controlada para evitar que los fallos de comunicación se presenten como respuestas válidas.

---

## 🐳 Ejecución mediante Docker

El proyecto dispone de un Dockerfile que permite ejecutar el backend en un entorno aislado y reproducible.

### 1. Construir la imagen

Desde la raíz del proyecto:

```powershell
docker build -t galaxy-study-api:latest .
```

### 2. Ejecutar el contenedor

```powershell
docker run -d --name galaxy-study --env-file .env -p 8000:8000 --restart unless-stopped galaxy-study-api:latest
```

El contenedor utilizará las variables de entorno del archivo `.env`.

Si ya existe un contenedor con el nombre `galaxy-study`, primero debe detenerse y eliminarse:

```powershell
docker stop galaxy-study
docker rm galaxy-study
```

Después se puede ejecutar nuevamente el comando de creación.

### 3. Comprobar el contenedor

```powershell
docker ps
```

### 4. Consultar los registros

```powershell
docker logs -f galaxy-study
```

### 5. Comprobar el estado de la API

```powershell
Invoke-RestMethod http://localhost:8000/health
```

La respuesta esperada incluye:

```json
{
  "status": "healthy",
  "service": "study-generator-api",
  "dependencies": {
    "gemini": "configured"
  }
}
```

El estado `configured` indica que la variable de entorno de Gemini está configurada; no sustituye una prueba real de generación.

### 6. Acceder a Swagger

http://localhost:8000/docs

### 7. Detener y eliminar el contenedor

Detener:

```powershell
docker stop galaxy-study
```

Eliminar:

```powershell
docker rm galaxy-study
```

**Nota:** Docker ejecuta el backend. El frontend React continúa ejecutándose mediante npm siguiendo las instrucciones de configuración anteriores.

---

## 🔐 Seguridad y buenas prácticas

El proyecto incorpora medidas para proteger la configuración y mantener organizada la estructura de desarrollo:

- Uso de variables de entorno para almacenar credenciales.
- Exclusión del archivo `.env` mediante `.gitignore`.
- Conservación de `.env.example` como plantilla sin credenciales reales.
- Exclusión de entornos virtuales y cachés de Python.
- Exclusión de `node_modules` y archivos de distribución del frontend.
- Uso de `.dockerignore` para evitar copiar archivos innecesarios al construir la imagen.
- Separación entre frontend, backend y servicio de inteligencia artificial.

---

## 🧪 Estado del desarrollo

| Componente | Estado |
|---|---|
| Configuración del entorno Python | Completado |
| Estructura de FastAPI | Implementada |
| Modelos Pydantic | Implementados |
| Validación de solicitudes y respuestas | Verificada |
| Integración con Gemini | Implementada y probada |
| Generación de resúmenes | Validada |
| Generación de preguntas y respuestas | Validada |
| Generación de rutinas | Validada |
| Generación de flashcards | Validada |
| Manejo de errores y reintentos | Implementado |
| Documentación Swagger | Implementada |
| Interfaz web React | Implementada |
| Integración frontend-backend | Probada |
| Protección de credenciales | Verificada |
| Construcción de imagen Docker | Verificada |
| Ejecución del backend en Docker | Verificada |
| Generación mediante Docker y Gemini | Probada |

---

## 👥 Organización del desarrollo

El proyecto se desarrolla de forma incremental, verificando cada componente antes de continuar con el siguiente.

La separación entre backend y frontend facilita el mantenimiento, la organización del código y la integración de los componentes del sistema.

Git y GitHub permiten centralizar el código fuente, documentar los cambios y facilitar el trabajo colaborativo.

---

## 🔗 Repositorio

[GitHub - Generador de Rutinas de Estudio y Flashcards](https://github.com/Heracles0710/Generador-de-Rutinas-de-Estudio-y-Flashcards)

---

**Galaxy Study**

*Transformando información en conocimiento.*