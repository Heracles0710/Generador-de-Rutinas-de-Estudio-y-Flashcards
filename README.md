# 🌌 Galaxy Study | Generador de Rutinas de Estudio y Flashcards

**Transformando información en conocimiento.**

Galaxy Study es una API inteligente desarrollada en Python que utiliza Google Gemini para transformar apuntes y materiales académicos en recursos de aprendizaje organizados y personalizados.

Su objetivo es facilitar la comprensión de contenidos, reforzar el aprendizaje y ayudar a los estudiantes a organizar su tiempo de estudio.

---

## 📚 Funcionalidades principales

A partir de un texto académico proporcionado por el usuario, Galaxy Study genera:

- **Resumen ejecutivo:** síntesis de los conceptos e ideas más importantes.
- **Preguntas y respuestas:** exactamente cinco preguntas de repaso con sus respectivas respuestas.
- **Rutina de estudio:** planificación personalizada según el tiempo disponible y el nivel de dificultad.
- **Flashcards:** exactamente cinco tarjetas de estudio relacionadas con las preguntas de repaso.

## 🛠️ Tecnologías utilizadas

| Tecnología | Función |
|---|---|
| Python 3.13 | Lenguaje principal |
| FastAPI | Desarrollo de la API |
| Uvicorn | Servidor ASGI |
| Pydantic | Validación de datos |
| HTTPX | Comunicación HTTP asíncrona |
| Google Gemini | Generación de contenido mediante IA |
| python-dotenv | Gestión de variables de entorno |
| Docker | Contenerización |
| Git y GitHub | Control de versiones y colaboración |

## 🏗️ Arquitectura del proyecto

La estructura actual del proyecto es:

```text
Proyecto-Generador-de-Rutinas-de-Estudio-y-Flashcards/
│
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── schemas.py
│   ├── ai_service.py
│   └── static/             # Interfaz web (HTML, CSS, JS) y tema de Swagger
│
├── .env                    # Variables privadas (no subir a Git)
├── .env.example            # Plantilla de configuración
├── .gitignore
├── .dockerignore
├── Dockerfile
├── requirements.txt
└── README.md
```

### Responsabilidad de los componentes

| Archivo | Responsabilidad |
|---|---|
| `main.py` | Configuración de FastAPI y definición de endpoints. |
| `schemas.py` | Modelos Pydantic para validar solicitudes y respuestas. |
| `static/` | Interfaz web y tema visual de la documentación Swagger. |
| `ai_service.py` | Comunicación con Gemini, generación de contenido y manejo de errores. |
| `requirements.txt` | Registro de las dependencias del proyecto. |
| `Dockerfile` | Instrucciones para construir la imagen Docker. |
| `.env` | Almacenamiento local de credenciales y configuración privada. |

## ⚙️ Instalación y configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/Heracles0710/Generador-de-Rutinas-de-Estudio-y-Flashcards.git

cd Generador-de-Rutinas-de-Estudio-y-Flashcards
```

### 2. Crear el entorno virtual

Se utiliza Python 3.13.

```powershell
py -3.13 -m venv .venv
```

Activar el entorno virtual en Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

### 3. Instalar las dependencias

```powershell
pip install -r requirements.txt
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto, tomando como referencia `.env.example`.

Su contenido debe incluir:

```env
GEMINI_API_KEY=TU_API_KEY
GEMINI_MODEL=gemini-3.5-flash-lite
```

**Importante:** La clave de Google Gemini es privada. Nunca debe compartirse ni subirse al repositorio de GitHub.

### 5. Ejecutar el servidor local

```powershell
python -m uvicorn app.main:app --reload
```

La API estará disponible en:

| Recurso | Dirección |
|---|---|
| Interfaz web | http://127.0.0.1:8000 |
| Información de la API | http://127.0.0.1:8000/api |
| Documentación Swagger | http://127.0.0.1:8000/docs |
| Esquema OpenAPI | http://127.0.0.1:8000/openapi.json |
| Estado del servicio | http://127.0.0.1:8000/health |

## 🔌 Endpoints de la API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Interfaz web de Galaxy Study. |
| GET | `/api` | Información general de la API. |
| GET | `/health` | Comprobación del estado del servicio. |
| POST | `/generate` | Generación de material de estudio mediante IA. |

### POST `/generate`

Este endpoint recibe el contenido académico y los parámetros de personalización.

**Ejemplo de solicitud:**

```json
{
  "content": "La fotosíntesis es el proceso mediante el cual las plantas transforman la energía luminosa en energía química...",
  "subject": "Biología",
  "study_time_minutes": 60,
  "difficulty": "intermedio"
}
```

**Parámetros de entrada:**

| Parámetro | Tipo | Descripción |
|---|---|---|
| `content` | String | Texto académico, entre 50 y 30.000 caracteres. |
| `subject` | String / null | Asignatura o tema de estudio. |
| `study_time_minutes` | Integer | Tiempo disponible, entre 15 y 480 minutos. |
| `difficulty` | String | `principiante`, `intermedio` o `avanzado`. |

Los parámetros opcionales utilizan sus valores predeterminados cuando no se proporcionan.

**Estructura de la respuesta:**

La API devuelve un objeto JSON con cuatro componentes:

1. `summary`: resumen ejecutivo.
2. `questions`: lista de exactamente cinco preguntas con sus respuestas.
3. `routine`: rutina de estudio organizada en bloques.
4. `flashcards`: lista de exactamente cinco tarjetas relacionadas con las preguntas.

## 🤖 Integración con Google Gemini

Galaxy Study utiliza la API Interactions de Google Gemini para analizar el contenido académico y generar los recursos de aprendizaje.

La comunicación con el servicio externo se realiza mediante HTTPX de forma asíncrona.

La integración contempla:

- Configuración mediante variables de entorno.
- Solicitudes con formato de salida JSON estructurado.
- Validación de respuestas mediante Pydantic.
- Control de errores HTTP.
- Manejo de problemas de conexión y tiempos de espera.
- Reintentos automáticos ante determinados errores temporales del proveedor.

## 🐳 Docker

El proyecto dispone de un Dockerfile basado en `python:3.13-slim`, que permite ejecutar la API en un entorno aislado y reproducible.

### Construir la imagen

Desde la raíz del proyecto:

```powershell
docker build -t galaxy-study-api .
```

### Ejecutar el contenedor

```powershell
docker run -d --name galaxy-study -p 8000:8000 --env-file .env galaxy-study-api
```

### Comprobar el contenedor

```powershell
docker ps
```

### Comprobar el estado de la API

```powershell
Invoke-RestMethod http://localhost:8000/health
```

La respuesta esperada es:

```json
{
  "status": "healthy",
  "service": "study-generator-api"
}
```

La documentación Swagger también estará disponible en:

http://localhost:8000/docs

### Detener el contenedor

```powershell
docker stop galaxy-study
```

### Volver a iniciarlo

```powershell
docker start galaxy-study
```

## 🧪 Estado del desarrollo

| Componente | Estado |
|---|---|
| Configuración de Python | Completado |
| Entorno virtual | Completado |
| Instalación de dependencias | Completado |
| Estructura de FastAPI | Completado |
| Modelos Pydantic | Completado |
| Integración con Gemini | Completado y probado |
| Generación de resúmenes | Validada |
| Generación de preguntas y respuestas | Validada |
| Generación de rutinas de estudio | Validada |
| Generación de flashcards | Validada |
| Manejo de errores y reintentos | Implementado y probado |
| Documentación Swagger | Implementada y probada |
| Imagen Docker | Construida |
| Contenedor Docker | Ejecutándose y verificado |
| Repositorio Git | Configurado |
| Publicación en GitHub | Pendiente |

## 👥 Organización del desarrollo

El proyecto se desarrolla de forma incremental, verificando cada componente antes de continuar con el siguiente.

El repositorio de GitHub permite centralizar el código fuente, documentar los cambios y facilitar el trabajo colaborativo entre los integrantes del equipo.

## 🔗 Repositorio

[GitHub - Generador de Rutinas de Estudio y Flashcards](https://github.com/Heracles0710/Generador-de-Rutinas-de-Estudio-y-Flashcards)

---

**Galaxy Study**

*Transformando información en conocimiento.*