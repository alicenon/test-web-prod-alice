from datetime import datetime
from typing import Annotated
from fastapi import APIRouter, HTTPException, Depends,Response, status
from pydantic import BaseModel

from app.database import machines_collection

from check_name import check_username


router = APIRouter(prefix="/rankings", tags=["rankings"])

@router.post("/test")
def hello_rankings():
    return {"message": "Hello from Rankings API Test!"}
class SubmissionFlagRequest(BaseModel):
    machine_id: int
    username: str
    submit_flag: str
    
@router.post("/submit-flag")
async def submit_flag(
    ranking_request: SubmissionFlagRequest,
    # settings=Depends(get_settings),
    ):
    machine = await machines_collection.find_one({"machine_id": ranking_request.machine_id})

    if not machine:
        raise HTTPException(status_code=404, detail="Machine not found")

    if ranking_request.submit_flag.strip() != machine["correct_flag"].strip():
        raise HTTPException(status_code=400, detail="Incorrect flag")

    if check_username(ranking_request.username):
        raise HTTPException(status_code=409, detail="Usuario contine parabras prohibidas [FASTAPI]")

    # if any(rank["username"] == ranking_request.username for rank in machine.get("rankings", [])):
    #     raise HTTPException(status_code=204, detail="User has already submitted a flag for this machine")
    # el any y el for no se puede entender hazlo con un for normal y un if dentro, no con una sola línea
    for rank in machine.get("rankings", []):
        if rank["username"] == ranking_request.username:
            raise HTTPException(status_code=409, detail="User has already submitted a flag for this machine")

    for rank in machine.get("rankings", []):
        if rank["username"] == None:
            update_data = await machines_collection.update_one(
                {
                    "machine_id": ranking_request.machine_id,
                    "rankings.username": None},
                {
                    "$set": {
                        "rankings.$.username": ranking_request.username,
                        "rankings.$.solvedAt": datetime.now()
                    }     
                }
            )
            return Response(status_code=status.HTTP_206_PARTIAL_CONTENT)
    return Response(status_code=status.HTTP_201_CREATED)