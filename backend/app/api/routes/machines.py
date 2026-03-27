from fastapi import APIRouter, HTTPException
from app.database import machines_collection

router = APIRouter(prefix="/machines", tags=["machines"])

@router.get("/")
def hello_machines():
    return {"message": "Hello from Machines API"}

@router.get("/get-machines")
async def get_machines_example():
    try:
        # Traemos todo de la colección
        cursor = machines_collection.find({}, {"_id": 0, "correct_flag": 0})  # Solo excluimos el campo correct_flag
        machines = await cursor.to_list(length=100)
        
        # Si esto funciona, el problema es el modelo (response_model)
        return machines 
    except Exception as e:
        # Esto te dirá el error real en la respuesta de Swagger
        return {"error": str(e)}

