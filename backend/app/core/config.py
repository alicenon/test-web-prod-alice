# settings = Settings()  # type: ignore
from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import HttpUrl
from functools import lru_cache
class Settings(BaseSettings):
    mongo_uri: str          # Corresponde a MONGO_URI
    mongo_db_name: str      # Corresponde a MONGO_DB_NAME
    collection_machines: str # Corresponde a COLLECTION_MACHINES
    collection_rankings: str # Corresponde a COLLECTION_RANKINGS

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")
    
@lru_cache
def get_settings():
    return Settings()
