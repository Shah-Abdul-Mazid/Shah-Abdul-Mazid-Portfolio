import asyncio
import logging
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException
from app.db import get_database
from app.schemas.cv import CVDataSchema
from app.api.v1.endpoints.portfolio import get_admin_user

router = APIRouter()
logger = logging.getLogger("cv-endpoint")


@router.get("")
async def get_cv(db=Depends(get_database)):
    """Public, sanitized read of the persisted CV data."""
    if db is None:
        return {"success": True, "data": None, "updatedAt": None}

    try:
        doc = await asyncio.wait_for(
            db["cv_content"].find_one({"key": "main"}),
            timeout=3.5,
        )
        if not doc or not isinstance(doc.get("data"), dict):
            return {"success": True, "data": None, "updatedAt": None}

        # Re-validate/sanitize stored data before returning to public clients
        validated = CVDataSchema.model_validate(doc["data"])
        return {
            "success": True,
            "data": validated.model_dump(),
            "updatedAt": doc.get("updated_at"),
        }
    except Exception as e:
        logger.warning(f"Error fetching CV from DB: {e}")
        return {"success": True, "data": None, "updatedAt": None}


@router.put("")
async def update_cv(
    payload: CVDataSchema,
    admin=Depends(get_admin_user),
    db=Depends(get_database),
):
    """Admin-only validated write for CV data."""
    if db is None:
        raise HTTPException(status_code=503, detail="Database connection is unavailable")

    clean_data = payload.model_dump()
    updated_at = datetime.now(timezone.utc).isoformat()

    try:
        await asyncio.wait_for(
            db["cv_content"].find_one_and_update(
                {"key": "main"},
                {
                    "$set": {
                        "key": "main",
                        "data": clean_data,
                        "updated_at": updated_at,
                        "updated_by": admin.get("email", "admin"),
                    }
                },
                upsert=True,
            ),
            timeout=5.0,
        )
    except Exception as e:
        logger.error(f"Error saving CV to DB: {e}")
        raise HTTPException(status_code=503, detail="Failed to persist CV data to database")

    return {
        "success": True,
        "message": "CV data saved and published successfully.",
        "data": clean_data,
        "updatedAt": updated_at,
    }
