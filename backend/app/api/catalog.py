from fastapi import APIRouter
from app.catalog.service import qiraat

router = APIRouter(prefix="/catalog", tags=["Catalog"])

@router.get("/qiraat")
def get_qiraat():
    return qiraat
