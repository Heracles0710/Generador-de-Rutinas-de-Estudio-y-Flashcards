
from typing import Literal

from pydantic import BaseModel, Field


# ==========================================
# DATOS QUE RECIBE LA API
# ==========================================

class StudyRequest(BaseModel):
    content: str = Field(
        ...,
        min_length=50,
        max_length=30000,
        description="Texto de los apuntes o material que se desea estudiar."
    )

    subject: str | None = Field(
        default=None,
        description="Asignatura o tema de estudio."
    )

    study_time_minutes: int = Field(
        default=60,
        ge=15,
        le=480,
        description="Tiempo disponible para estudiar, expresado en minutos."
    )

    difficulty: Literal[
        "principiante",
        "intermedio",
        "avanzado"
    ] = Field(
        default="intermedio",
        description="Nivel de dificultad del estudiante."
    )


# ==========================================
# PREGUNTAS Y RESPUESTAS
# ==========================================

class QuestionAnswer(BaseModel):
    question: str = Field(
        ...,
        description="Pregunta de repaso."
    )

    answer: str = Field(
        ...,
        description="Respuesta correcta y explicativa."
    )


# ==========================================
# FLASHCARDS
# ==========================================

class Flashcard(BaseModel):
    front: str = Field(
        ...,
        description="Pregunta o concepto mostrado en el frente."
    )

    back: str = Field(
        ...,
        description="Respuesta o explicación mostrada al reverso."
    )

    related_question_number: int = Field(
        ...,
        ge=1,
        le=5,
        description="Número de la pregunta de repaso relacionada."
    )


# ==========================================
# RUTINA DE ESTUDIO
# ==========================================

class StudyBlock(BaseModel):
    title: str = Field(
        ...,
        description="Nombre de la actividad."
    )

    duration_minutes: int = Field(
        ...,
        ge=5,
        description="Duración de la actividad en minutos."
    )

    activity: str = Field(
        ...,
        description="Descripción de lo que debe realizar el estudiante."
    )


class StudyRoutine(BaseModel):
    title: str = Field(
        ...,
        description="Título de la rutina de estudio."
    )

    total_minutes: int = Field(
        ...,
        ge=15,
        description="Duración total de la rutina."
    )

    blocks: list[StudyBlock] = Field(
        ...,
        min_length=1,
        max_length=8,
        description="Actividades organizadas en bloques de estudio."
    )


# ==========================================
# RESPUESTA COMPLETA DE LA API
# ==========================================

class StudyResponse(BaseModel):
    summary: str = Field(
        ...,
        description="Resumen ejecutivo del material proporcionado."
    )

    questions: list[QuestionAnswer] = Field(
        ...,
        min_length=5,
        max_length=5,
        description="Exactamente cinco preguntas con sus respuestas."
    )

    routine: StudyRoutine = Field(
        ...,
        description="Rutina de estudio personalizada."
    )

    flashcards: list[Flashcard] = Field(
        ...,
        min_length=5,
        max_length=5,
        description="Cinco flashcards relacionadas con las preguntas."
    )
