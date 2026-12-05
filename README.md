# 🌌 Galaxy Study | Generador de Rutinas de Estudio y Flashcards

**Transformando información en conocimiento.**

Galaxy Study es una plataforma de aprendizaje asistida por inteligencia artificial, desarrollada con **FastAPI, React y Google Gemini**.

Su objetivo es transformar textos largos y apuntes académicos en recursos de aprendizaje organizados, facilitando la comprensión de contenidos y la planificación del tiempo de estudio.

---

## 📚 Funcionalidades principales

A partir del contenido académico proporcionado por el estudiante, Galaxy Study genera:

- **Resumen ejecutivo:** síntesis de las ideas y conceptos más importantes.
- **Preguntas y respuestas:** exactamente cinco preguntas de repaso con sus respectivas respuestas.
- **Rutina de estudio:** planificación organizada según el tiempo disponible y el nivel de dificultad.
- **Flashcards:** exactamente cinco tarjetas de estudio relacionadas con el contenido generado.

La plataforma cuenta con una interfaz web que permite introducir los apuntes, configurar los parámetros de estudio y consultar los resultados generados por la inteligencia artificial.

## 🛠️ Tecnologías utilizadas

| Tecnología | Función |
|---|---|
| Python | Lenguaje principal del backend |
| FastAPI | Desarrollo de la API REST |
| Uvicorn | Servidor ASGI |
| Pydantic | Validación de datos |
| HTTPX | Comunicación HTTP asíncrona |
| Google Gemini | Generación de contenido mediante IA |
| python-dotenv | Gestión de variables de entorno |
| React | Desarrollo de la interfaz web |
| Vite | Herramienta de desarrollo del frontend |
| CSS | Diseño y animaciones de la interfaz |
| Docker | Contenerización del backend |
| Git y GitHub | Control de versiones |

## 🏗️ Arquitectura del proyecto

El proyecto está organizado en dos componentes principales: backend y frontend.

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
├── .env
├── .env.example
├── .gitignore
├── .dockerignore
├── Dockerfile
├── requirements.txt
└── README.md
```

### Responsabilidad de los componentes

| Archivo | Responsabilidad |
|---|---|
| `app/main.py` | Configuración de FastAPI y definición de endpoints. |
| `app/schemas.py` | Modelos Pydantic para validar solicitudes y respuestas. |
| `app/ai_service.py` | Comunicación con Gemini, generación de contenido y manejo de errores. |
| `frontend/src/App.jsx` | Componente principal e interacción de la interfaz. |
| `frontend/src/App.css` | Estilos y animaciones de la aplicación. |
| `frontend/src/index.css` | Estilos globales. |
| `requirements.txt` | Dependencias del backend. |
| `frontend/package.json` | Dependencias y scripts del frontend. |
| `Dockerfile` | Instrucciones para construir la imagen del backend. |
| `.env` | Almacenamiento local de credenciales y configuración privada. |

## ⚙️ Instalación y configuración

### Requisitos previos

Antes de ejecutar el proyecto, se necesita:

- Python 3.13.
- Node.js y npm.
- Git.
- Una clave de API de Google Gemini.
- Docker Desktop (para ejecutar el backend mediante Docker).

### 1. Clonar el repositorio

```bash
git clone https://github.com/Heracles0710/Generador-de-Rutinas-de-Estudio-y-Flashcards.git

cd Generador-de-Rutinas-de-Estudio-y-Flashcards
```

### 2. Configurar el backend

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

### 3. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto, tomando como referencia `.env.example`.

Su contenido debe incluir:

```env
GEMINI_API_KEY=TU_API_KEY
GEMINI_MODEL=gemini-3.5-flash-lite
```

**Importante:** La clave de Google Gemini es privada. Nunca debe compartirse ni subirse al repositorio de GitHub.

El archivo `.gitignore` está configurado para excluir las variables de entorno y otros archivos sensibles.

### 4. Ejecutar el backend

Desde la raíz del proyecto, con el entorno virtual activado:

```powershell
python -m uvicorn app.main:app --reload
```

El backend estará disponible en:

`http://127.0.0.1:8000`

### 5. Configurar el frontend

Abrir una segunda terminal y entrar en la carpeta del frontend:

```powershell
cd frontend
```

Instalar las dependencias:

```powershell
npm install
```

Iniciar el servidor de desarrollo:

```powershell
npm run dev
```

La interfaz web estará disponible en:

`http://localhost:5173`

**Importante:** El backend y el frontend deben ejecutarse simultáneamente en terminales separadas. El frontend se comunica con la API mediante el servicio FastAPI.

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
4. `flashcards`: lista de exactamente cinco tarjetas de estudio.

## 🤖 Integración con Google Gemini

Galaxy Study utiliza la API Interactions de Google Gemini para analizar el contenido académico y generar los recursos de aprendizaje.

La comunicación con el servicio externo se realiza mediante HTTPX de forma asíncrona.

La integración contempla:

- Configuración mediante variables de entorno.
- Ingeniería de prompts para obtener respuestas estructuradas.
- Validación de respuestas mediante Pydantic.
- Control de errores HTTP.
- Manejo de problemas de conexión y tiempos de espera.
- Reintentos automáticos ante determinados errores temporales del proveedor.

## 🐳 Docker

El proyecto dispone de un Dockerfile que permite ejecutar el backend en un entorno aislado y reproducible.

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

### Consultar los registros

```powershell
docker logs -f galaxy-study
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

`http://localhost:8000/docs`

### Detener el contenedor

```powershell
docker stop galaxy-study
```

### Eliminar el contenedor

```powershell
docker rm galaxy-study
```

**Nota:** Docker ejecuta el backend. El frontend React se inicia mediante npm siguiendo las instrucciones anteriores.

## 🔐 Seguridad y buenas prácticas

El proyecto incorpora medidas para proteger la configuración y mantener organizada la estructura de desarrollo:

- Uso de variables de entorno para almacenar credenciales.
- Exclusión del archivo `.env` mediante `.gitignore`.
- Exclusión de entornos virtuales y cachés de Python.
- Exclusión de `node_modules` y archivos de distribución del frontend.
- Archivo `.env.example` para documentar la configuración requerida sin exponer credenciales.
- Archivo `.dockerignore` para evitar copiar archivos innecesarios al construir la imagen.

## 🧪 Estado del desarrollo

| Componente | Estado |
|---|---|
| Configuración del entorno Python | Completado |
| Estructura de FastAPI | Implementada |
| Modelos Pydantic | Implementados |
| Integración con Gemini | Implementada y probada |
| Generación de resúmenes | Validada |
| Generación de preguntas y respuestas | Validada |
| Generación de rutinas | Validada |
| Generación de flashcards | Validada |
| Manejo de errores y reintentos | Implementado |
| Documentación Swagger | Implementada |
| Interfaz web React | Implementada |
| Integración frontend-backend | Implementada |
| Protección de credenciales | Configurada |
| Dockerfile | Implementado |
| Validación final de Docker y entrega | Pendiente |

## 👥 Organización del desarrollo

El proyecto se desarrolla de forma incremental, verificando cada componente antes de continuar con el siguiente.

La separación entre backend y frontend facilita el mantenimiento, la organización del código y la integración de los componentes del sistema.

Git y GitHub permiten centralizar el código fuente, documentar los cambios y facilitar el trabajo colaborativo.

## 🔗 Repositorio

[GitHub - Generador de Rutinas de Estudio y Flashcards](https://github.com/Heracles0710/Generador-de-Rutinas-de-Estudio-y-Flashcards)

---

**Galaxy Study**

*Transformando información en conocimiento.*