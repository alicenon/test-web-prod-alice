from fastapi import APIRouter

from app.api.routes import machines, rankings
# from app.core.config import settings

api_router = APIRouter()
api_router.include_router(machines.router)
api_router.include_router(rankings.router)