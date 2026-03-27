from typing import List
from enum import Enum
from pydantic import BaseModel, Field

from app.rankings_schemas import  RankingInDB

class Difficulty(str, Enum):
    basic = "Básico"
    easy = "Fácil"
    medium = "Intermedio"
    hard = "Difícil"


class MachineBase(BaseModel):
    machine_id: int = Field(..., ge=1)
    name: str = Field(..., min_length=1)
    difficulty: Difficulty
    description: str
    image: str
    size: str
    tags: List[str] = Field(..., min_length=1)
    author: str
    link: str
    correct_flag: str = Field(..., min_length=1)
    rankings: List[RankingInDB] = Field(default_factory=list)
    
    class Config:
        extra = "forbid"

class MachineConfig(BaseModel):
    machines: List[MachineBase]
