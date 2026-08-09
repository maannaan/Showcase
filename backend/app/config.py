import os

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = ""
    redis_url: str = ""
    typesense_host: str = ""
    typesense_port: int = 8108
    cors_origins: str = "*"

    def require_database(self) -> str:
        value = self.database_url or os.environ.get("DATABASE_URL", "")
        if value:
            return value
        return os.environ["DATABASE_URL"]


settings = Settings()
