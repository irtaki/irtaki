from fastapi import FastAPI
from app.api.catalog import router as catalog_router

app = FastAPI(
    title="IRTAKI API",
    version="0.1.0"
)

app.include_router(catalog_router)

@app.get("/")
def root():
    return {"application": "IRTAKI"}
