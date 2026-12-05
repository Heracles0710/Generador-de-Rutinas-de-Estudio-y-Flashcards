
from typing import Annotated, Literal

from pydantic import (
    BaseModel,
    Field,
    StringConstraints,
    model_validator
)


# ==========================================
# VALIDACIONES REUTILIZABLES
# ==========================================

NonEmptyText = Annotated[
    str,
    StringConstraints(
        strip_whitespace=True,
        min_length=1
    )
]

StudyContent = Annotated[
    str,
    StringConstraints(
        strip_whitespace=True,
        min_length=50,
        max_length=30000
    )
]


# ==========================================
# DATOS QUE RECIBE LA API
# ==========================================

class StudyRequest(BaseModel):
    content: StudyContent = Field(
        ...,
        description="Texto de los apuntes o material que se desea estudiar."
    )

    subject: NonEmptyText | None = Field(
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
    question: NonEmptyText = Field(
        ...,
        description="Pregunta de repaso."
    )

    answer: NonEmptyText = Field(
        ...,
        description="Respuesta correcta y explicativa."
    )


# ==========================================
# FLASHCARDS
# ==========================================

class Flashcard(BaseModel):
    front: NonEmptyText = Field(
        ...,
        description="Pregunta o concepto mostrado en el frente."
    )

    back: NonEmptyText = Field(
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
    title: NonEmptyText = Field(
        ...,
        description="Nombre de la actividad."
    )

    duration_minutes: int = Field(
        ...,
        ge=5,
        description="Duración de la actividad en minutos."
    )

    activity: NonEmptyText = Field(
        ...,
        description="Descripción de lo que debe realizar el estudiante."
    )


class StudyRoutine(BaseModel):
    title: NonEmptyText = Field(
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

    @model_validator(mode="after")
    def validate_total_duration(self):
        calculated_duration = sum(
            block.duration_minutes for block in self.blocks
        )

        if calculated_duration != self.total_minutes:
            raise ValueError(
                "La duración total debe coincidir con la suma "
                "de las duraciones de los bloques."
            )

        return self


# ==========================================
# RESPUESTA COMPLETA DE LA API
# ==========================================

class StudyResponse(BaseModel):
    summary: NonEmptyText = Field(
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
