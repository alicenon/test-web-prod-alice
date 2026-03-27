from fastapi import FastAPI
# from fastapi.routing import APIRoute
from starlette.middleware.cors import CORSMiddleware
from app.api.main import api_router
# from app.core.config import settings
# from app.core.db import engine, machines_col
from contextlib import asynccontextmanager
from .database import client

import json
from pydantic import ValidationError

from app.machines_schemas import MachineConfig
import logging
logger = logging.getLogger("uvicorn.info")

def load_config(path: str) -> MachineConfig:
    with open(path, "r", encoding="utf-8") as f:
        data = json.load(f)

    return MachineConfig(machines=data)

async def load_db():
    config: MachineConfig

    try:
        config = load_config("app/machines.json")
        logger.info("Config is valid")
        logger.info(config)
        
    except ValidationError as e:
        logger.error("Config is invalid")
        logger.error(e)

@asynccontextmanager
async def lifespan(app: FastAPI):
    await client.admin.command('ping')
    
    
    logger.info("🚚 Cargando máquinas desde el JSON a Mongo...")
    try:
        config = load_config("app/machines.json")
            
        from .database import sync_machine_config
        await sync_machine_config(config)
        logger.info(f"✅ máquinas cargadas.")
                
    except Exception as e:
        logger.error(f"❌ Falló la carga del JSON: {e}")
            
    yield
    client.close()

app = FastAPI(lifespan=lifespan)

app.add_middleware(
        CORSMiddleware,
        allow_origins=["http://localhost:5173"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

# from .models import MachinePublic
# from typing import List
# @app.get("/machinesejemplo")
# async def get_machines_example():
#     try:
#         # Traemos todo de la colección
#         cursor = machines_col.find({}, {"_id": 0})
#         machines = await cursor.to_list(length=100)
        
#         # Si esto funciona, el problema es el modelo (response_model)
#         return machines 
#     except Exception as e:
#         # Esto te dirá el error real en la respuesta de Swagger
#         return {"error": str(e)}

app.include_router(api_router, prefix="/api/v1")

# app = FastAPI(
#     title=settings.PROJECT_NAME,
#     openapi_url=f"{settings.API_V1_STR}/openapi.json",
#     generate_unique_id_function=custom_generate_unique_id,
# )

# Set all CORS enabled origins
# if settings.all_cors_origins:
#     app.add_middleware(
#         CORSMiddleware,
#         allow_origins=settings.all_cors_origins,
#         allow_credentials=True,
#         allow_methods=["*"],
#         allow_headers=["*"],
#     )
# app.include_router(api_router, prefix=settings.API_V1_STR)

# from functools import lru_cache
# from typing import Annotated
# from fastapi import Depends
# from .core import config
# import logging
# logger = logging.getLogger("uvicorn.info")

# @app.get("/info")
# async def info(settings: Annotated[config.Settings, Depends(config.get_settings)]):
#     logger.info("Consulta de configuración realizada")
#     return {
#         "mongo uri": "Protected",
#         "db_name": settings.mongo_db_name,
#         "col_machines": settings.collection_machines,
#         "col_rankings": settings.collection_rankings,
#     }