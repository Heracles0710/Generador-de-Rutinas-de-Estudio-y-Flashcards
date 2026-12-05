
from fastapi import FastAPI, HTTPException
from fastapi.responses import Response
from fastapi.openapi.docs import get_swagger_ui_html
from fastapi.middleware.cors import CORSMiddleware

from app.schemas import StudyRequest, StudyResponse
from app.ai_service import (
    generate_study_material,
    GeminiServiceError
)


app = FastAPI(
    title="Galaxy Study | API",
    description=(
        "Plataforma inteligente para generar resúmenes, "
        "preguntas, rutinas de estudio y flashcards."
    ),
    version="1.0.0",
    docs_url=None
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", tags=["Sistema"])
async def root():
    return {
        "message": "Bienvenido a Galaxy Study",
        "status": "online",
        "documentation": "/docs"
    }


@app.get("/health", tags=["Sistema"])
async def health_check():
    from app.ai_service import GEMINI_API_KEY

    return {
        "status": "healthy",
        "service": "study-generator-api",
        "dependencies": {
            "gemini": (
                "configured"
                if GEMINI_API_KEY
                else "not_configured"
            )
        }
    }


@app.post(
    "/generate",
    response_model=StudyResponse,
    summary="Generar material de estudio",
    description=(
        "Analiza el contenido proporcionado y genera un resumen, "
        "cinco preguntas, una rutina de estudio y cinco flashcards."
    ),
    tags=["Generación de contenido"]
)
async def generate_study(request: StudyRequest):
    try:
        result = await generate_study_material(request)
        return result

    except GeminiServiceError as error:
        raise HTTPException(
            status_code=502,
            detail=str(error)
        ) from error


# -----------------------------------------
# PERSONALIZACIÓN DE SWAGGER UI
# -----------------------------------------

CUSTOM_SWAGGER_CSS = """
/* Fondo general */
body {
    background: #090d18 !important;
}

.swagger-ui {
    color: #e5e7eb;
    font-family: Inter, "Segoe UI", sans-serif;
}

/* Barra superior */
.swagger-ui .topbar {
    background: linear-gradient(100deg, #17102e, #25134a, #111a36);
    padding: 12px 0;
    border-bottom: 1px solid #493477;
}

.swagger-ui .topbar-wrapper {
    max-width: 1200px;
    margin: auto;
}

.swagger-ui .topbar-wrapper img {
    display: none;
}

.swagger-ui .topbar-wrapper .link:after {
    content: "GALAXY STUDY  /  API CENTER";
    color: #d8c4ff;
    font-size: 18px;
    font-weight: 800;
    letter-spacing: 2px;
}

/* Contenedor principal */
.swagger-ui .wrapper {
    max-width: 1200px;
}

.swagger-ui .info {
    margin: 40px 0 30px;
}

.swagger-ui .info .title {
    color: #ffffff;
    font-size: 32px;
    font-weight: 800;
}

.swagger-ui .info p,
.swagger-ui .info li {
    color: #aeb8cc;
    font-size: 14px;
}

/* Información de versión */
.swagger-ui .info .title small {
    background: #30204e;
    border: 1px solid #7652a9;
    color: #d9c4ff;
    border-radius: 8px;
    padding: 5px 10px;
}

/* Bloques de endpoints */
.swagger-ui .opblock {
    background: #111827;
    border-radius: 12px;
    border: 1px solid #293449;
    box-shadow: 0 5px 18px rgba(0,0,0,.18);
    overflow: hidden;
    margin-bottom: 14px;
}

.swagger-ui .opblock .opblock-summary {
    border-bottom: 1px solid #293449;
    padding: 12px;
}

.swagger-ui .opblock .opblock-summary-description,
.swagger-ui .opblock .opblock-summary-path,
.swagger-ui .opblock .opblock-summary-method {
    color: #f1f5f9;
}

.swagger-ui .opblock .opblock-section-header {
    background: #1b263a;
    color: #ffffff;
    border-color: #34415a;
}

.swagger-ui .opblock-body {
    background: #111827;
}

/* Textos y encabezados */
.swagger-ui h1,
.swagger-ui h2,
.swagger-ui h3,
.swagger-ui h4,
.swagger-ui label,
.swagger-ui .parameter__name,
.swagger-ui .response-col_status {
    color: #e5e7eb !important;
}

.swagger-ui p,
.swagger-ui .renderedMarkdown p {
    color: #b8c3d6;
}

/* Modelos y esquemas */
.swagger-ui section.models {
    border: 1px solid #34415a;
    border-radius: 12px;
    background: #111827;
}

.swagger-ui section.models h4 {
    color: #d8c4ff;
}

.swagger-ui .model-container {
    background: #172033;
    border-radius: 8px;
}

/* Entradas y áreas de texto */
.swagger-ui input,
.swagger-ui textarea,
.swagger-ui select {
    background: #0b1220 !important;
    color: #ffffff !important;
    border: 1px solid #465574 !important;
    border-radius: 7px !important;
}

.swagger-ui textarea {
    min-height: 110px;
}

/* Botones */
.swagger-ui .btn {
    border-radius: 7px;
    font-weight: 700;
}

.swagger-ui .btn.execute {
    background: #7138d4;
    border-color: #8b5cf6;
    color: #ffffff;
}

.swagger-ui .btn.execute:hover {
    background: #8951eb;
}

.swagger-ui .btn.cancel {
    color: #fca5a5;
    border-color: #ef4444;
}

/* Respuestas */
.swagger-ui .responses-wrapper {
    background: #111827;
}

.swagger-ui .response {
    border-bottom: 1px solid #293449;
}

.swagger-ui .response-col_description {
    color: #cbd5e1;
}

/* Bloques de código */
.swagger-ui pre,
.swagger-ui .highlight-code {
    background: #080d18 !important;
    color: #d8e2f0 !important;
    border-radius: 8px;
}

/* Enlaces y detalles */
.swagger-ui a {
    color: #b99aff;
}

.swagger-ui .model-toggle:after {
    filter: invert(1);
}

/* Ocultar elementos innecesarios */
.swagger-ui .information-container .info .base-url {
    color: #a78bfa;
}
"""


@app.get("/docs/custom.css", include_in_schema=False)
async def swagger_custom_css():
    return Response(
        content=CUSTOM_SWAGGER_CSS,
        media_type="text/css"
    )


@app.get("/docs", include_in_schema=False)
async def custom_swagger_ui():
    return get_swagger_ui_html(
        openapi_url=app.openapi_url,
        title="Galaxy Study | API Documentation",
        swagger_css_url="/docs/custom.css",
        swagger_ui_parameters={
            "deepLinking": True,
            "displayRequestDuration": True,
            "filter": True,
            "docExpansion": "none",
            "defaultModelsExpandDepth": 1,
            "syntaxHighlight": {
                "theme": "obsidian"
            }
        }
    )
