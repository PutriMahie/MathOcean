from fastapi import FastAPI
from pydantic import BaseModel
from datetime import datetime, timezone
app = FastAPI(title="MathOcean API", version="1.0.0")
class Student(BaseModel):
    code: str
class Result(BaseModel):
    student_code: str
    score: int
    total: int
class Reflection(BaseModel):
    student_code: str
    ratings: list[int]
@app.get("/health")
def health():
    return {"status":"ok","service":"MathOcean"}
@app.post("/api/student/verify")
def verify(data: Student):
    code = data.code.strip()
    return {"valid": bool(code), "student_code": code}
@app.post("/api/results")
def save_result(data: Result):
    return {"saved": True, "received": data.model_dump(), "created_at": datetime.now(timezone.utc).isoformat(),
            "note":"Prototype: sambungkan database untuk penyimpanan permanen."}
@app.post("/api/cognitive-load")
def save_reflection(data: Reflection):
    if any(x < 1 or x > 5 for x in data.ratings):
        return {"saved":False,"error":"Nilai harus 1 sampai 5"}
    return {"saved":True,"received":data.model_dump(),
            "note":"Refleksi prototipe; bukan instrumen tervalidasi."}
@app.post("/api/tutor")
def tutor(payload: dict):
    question = str(payload.get("question",""))
    return {"answer":"Coba tuliskan informasi yang diketahui, tentukan konsep matematika yang sesuai, lalu selesaikan langkah demi langkah. Pertanyaanmu: "+question,
            "mode":"fallback"}
