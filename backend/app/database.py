import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from app.machines_schemas import MachineConfig, MachineBase

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")
DB_NAME = os.getenv("MONGO_DB_NAME")
MACHINES = os.getenv("COLLECTION_MACHINES")

client = AsyncIOMotorClient(MONGO_URI)
db = client[DB_NAME]
machines_collection = db[MACHINES]

async def sync_machine_config(config: MachineConfig) -> None:
    machines = config.machines
    for machine in machines:
        machine_data = machine.model_dump()

        exists = await machines_collection.find_one(
            {"machine_id": machine.machine_id})

        if not exists:
            await machines_collection.insert_one(machine_data)
            print(f"Machine created in db:\n id -> {machine.machine_id}\n\
                name -> {machine.name}")

        else:
            temp: MachineBase = exists
            if temp != machine:
                await machines_collection.update_one(
                    {"machine_id": machine.machine_id},
                    {"$set": machine_data,
                     "$setOnInsert":{ # solo se ejecuta si la maquina es nueva
                            "rankings": machine_data.pop("rankings", None)
                         } })
                print(f"Machine updated in db:\n id -> {machine.machine_id}\n\
                    name -> {machine.name}")
            else:
                print(f"Machine exists in db:\n id -> {machine.machine_id}\n\
                    name -> {machine.name}")

