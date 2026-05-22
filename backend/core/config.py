from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    jwt_secret: str = "dev-secret-change-in-production-32chars"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 60
    environment: str = "development"
    allowed_origins: list[str] = ["http://localhost:5173"]
    port: int = 8001

    # Local Ollama — no cloud API keys required
    ollama_base_url: str = "http://localhost:11434"
    ollama_model: str = "qwen2.5:3b-instruct"
    ollama_max_tokens: int = 512
    ollama_timeout_seconds: float = 120.0

    model_config = SettingsConfigDict(
        env_prefix="IGENIE_",
        env_file=".env",
        extra="ignore",
    )


settings = Settings()
