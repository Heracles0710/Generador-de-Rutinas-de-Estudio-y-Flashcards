from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.schemas import StudyRequest, StudyResponse
from app.ai_service import (
    generate_study_material,
    GeminiServiceError
)


STATIC_DIR = Path(__file__).parent / "static"


app = FastAPI(
    title="Galaxy Study | API",
    description=(
        "Plataforma inteligente para generar resúmenes, "
        "preguntas, rutinas de estudio y flashcards."
    ),
    version="1.0.0",
    docs_url=None
)

app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


# -----------------------------------------
# INTERFAZ WEB
# -----------------------------------------

@app.get("/", include_in_schema=False)
async def web_app():
    return FileResponse(STATIC_DIR / "index.html")


# -----------------------------------------
# API
# -----------------------------------------

@app.get("/api", tags=["Sistema"])
async def api_info():
    return {
        "message": "Bienvenido a Galaxy Study",
        "status": "online",
        "documentation": "/docs"
    }


@app.get("/health", tags=["Sistema"])
async def health_check():
    return {
        "status": "healthy",
        "service": "study-generator-api"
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
# DOCUMENTACIÓN (Swagger UI con el diseño Galaxy)
# -----------------------------------------

@app.get("/docs", include_in_schema=False)
async def docs_page():
    return FileResponse(STATIC_DIR / "docs.html")
