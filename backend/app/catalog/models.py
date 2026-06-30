from pydantic import BaseModel
from typing import List

class Tariq(BaseModel):
    id: str
    name_ar: str
    name_en: str

class Riwaya(BaseModel):
    id: str
    name_ar: str
    name_en: str
    turuq: List[Tariq]

class Qiraa(BaseModel):
    id: str
    name_ar: str
    name_en: str
    riwayat: List[Riwaya]
