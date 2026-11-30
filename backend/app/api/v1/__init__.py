from fastapi import APIRouter
from app.api.v1 import admin, auth, medical, nabh, public

api_router = APIRouter()
api_router.include_router(auth.router)
api_router.include_router(public.router)
api_router.include_router(nabh.router)
api_router.include_router(medical.router)
api_router.include_router(admin.router)
