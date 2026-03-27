# modelos con pydantic
from pydantic import BaseModel, Field, constr, HttpUrl
from typing import List
from datetime import datetime, timezone


# --- NIVEL 1: RANKINGS (Sub-documentos) ---

class RankingBase(BaseModel):
    username: str | None = Field(
        default=None, 
        max_length=30, 
        description="Nombre de usuario del jugador, máximo 30 caracteres"
    )
    position: int = Field(
        gt=0,
        le=3,
        description="CAMPO DEL PODIO OBLIGATORIO MAYOR QUE CERO, MENOR O IGUAL QUE 3"
    )

class RankingInDB(RankingBase):
    # Aquí es donde aplicamos tu lógica de fecha automática
    solvedAt: datetime | None = Field(
        default_factory=lambda: datetime.now(timezone.utc),
        description="Fecha y hora en la que se resolvió la máquina"
    )
    
# --- NIVEL 2: MÁQUINAS (Colección Principal) ---

# class MachineBase(BaseModel):
#     machine_id: int = Field(..., ge=1, description="ID numérico de la máquina")
#     name: str = Field(..., min_length=1)
#     difficulty: str = Field(..., pattern="^(Básico|Fácil|Intermedio|Difícil)$")
#     description: str
#     image: str
#     size: str
#     tags: List[str] = Field(..., min_length=1)
#     author: str
#     link: HttpUrl

# class MachineCreate(MachineBase):
#     # MODELO PARA GUARDAR EN DB (Con la flag sensible)
#     correct_flag: str = Field(..., min_length=1, description="Flag correcta para validar")
#     rankings: List[RankingInDB] = Field(default_factory=list)

# class MachinePublic(MachineBase):
#     # MODELO PARA EL FRONTEND (Sin la flag por seguridad)
#     rankings: List[RankingInDB]