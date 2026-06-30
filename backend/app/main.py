from fastapi import FastAPI

app = FastAPI(
    title="IRTAKI API",
    version="0.1.0",
    description="Backend officiel d'IRTAKI"
)

@app.get("/")
def root():
    return {
        "application": "IRTAKI",
        "status": "running"
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }
