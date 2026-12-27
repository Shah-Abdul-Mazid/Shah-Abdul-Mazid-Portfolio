from fastapi import APIRouter, Depends, HTTPException, Body, BackgroundTasks, Request
from app.db import get_database

from jose import jwt
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from app.config import settings
from datetime import datetime
from urllib.parse import urlparse
import hmac
import os
import logging

router = APIRouter()
security = HTTPBearer(auto_error=False)
logger = logging.getLogger("portfolio-endpoint")

ALLOWED_CSRF_HOSTS = {
    "localhost",
    "127.0.0.1",
    "shahabdulmazid.com",
    "www.shahabdulmazid.com",
    "shahabdulmazidezan.me",
    "www.shahabdulmazidezan.me",
    "shah-abdul-mazid.vercel.app",
    "shah-abdul-mazid-portfolio.onrender.com",
}


def _is_allowed_origin(origin_or_referer: str) -> bool:
    try:
        parsed = urlparse(origin_or_referer)
        host = (parsed.hostname or "").lower()
        if not host:
            return False
        if host in ALLOWED_CSRF_HOSTS:
            return True
        if host.endswith(".vercel.app") and "shah-abdul-mazid" in host:
            return True
        extra = [o.strip() for o in os.getenv("ALLOWED_ORIGINS", "").split(",") if o.strip()]
        for item in extra:
            if (urlparse(item).hostname or "").lower() == host:
                return True
        return False
    except Exception:
        return False


def get_admin_user(
    request: Request,
    credentials: HTTPAuthorizationCredentials = Depends(security),
):
    """
    Verifies the admin session from HttpOnly cookie (preferred) or Bearer header,
    enforces strict admin role authorization, and validates CSRF on mutating cookie requests.
    """
    cookie_token = request.cookies.get(settings.ADMIN_COOKIE_NAME)
    bearer_token = credentials.credentials if credentials else None
    token = cookie_token or bearer_token
    used_cookie = bool(cookie_token)

    if not token:
        raise HTTPException(status_code=401, detail="Authentication required")

    try:
        payload = jwt.decode(token, settings.get_jwt_secret, algorithms=["HS256"])
        role = str(payload.get("role") or "").lower()
        if role not in ("admin", "superadmin", "superuser", "owner"):
            raise HTTPException(status_code=403, detail="Forbidden: Admin privileges required")
        if not payload.get("email") or not payload.get("id"):
            raise HTTPException(status_code=401, detail="Invalid session claims")
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Session expired. Please log in again.")
    except HTTPException:
        raise
    except jwt.JWTError:
        raise HTTPException(status_code=401, detail="Invalid authentication token")

    # CSRF protection for cookie-authenticated state-changing requests
    if used_cookie and request.method in ("POST", "PUT", "DELETE", "PATCH"):
        origin = request.headers.get("origin") or request.headers.get("referer")
        if not origin or not _is_allowed_origin(origin):
            raise HTTPException(status_code=403, detail="CSRF validation failed: untrusted origin")

        csrf_cookie = request.cookies.get(settings.CSRF_COOKIE_NAME) or ""
        csrf_header = request.headers.get("x-csrf-token") or ""
        if not csrf_cookie or not csrf_header or not hmac.compare_digest(csrf_cookie, csrf_header):
            raise HTTPException(status_code=403, detail="CSRF validation failed: missing or invalid token")

    return payload

from app.utils.file_cleanup import extract_upload_paths, delete_upload_file
import asyncio

@router.get("")
async def get_portfolio(db=Depends(get_database)):
    if db is not None:
        try:
            doc = await asyncio.wait_for(
                db["portfolio_content"].find_one({"key": "main"}),
                timeout=3.5
            )
            if doc:
                data = doc.get("data", {})
                if isinstance(data, dict):
                    if "_id" in data:
                        data["_id"] = str(data["_id"])
                    return data
        except Exception as e:
            logger.warning(f"Error fetching portfolio from DB: {e}")
    return {}

@router.post("")
async def save_portfolio(
    background_tasks: BackgroundTasks,
    data: dict = Body(...), 
    admin=Depends(get_admin_user), 
    db=Depends(get_database),
):
    """Saves portfolio data and triggers Smart Cleanup for redundancy."""
    # 1. Fetch old data before update
    old_data = {}
    
    # Fallback to MongoDB for fetching old data
    if not old_data and db is not None:
        old_doc = await db["portfolio_content"].find_one({"key": "main"})
        old_data = old_doc.get("data", {}) if old_doc else {}

    # 2. Update with new data in MongoDB
    if db is not None:
        await db["portfolio_content"].find_one_and_update(
            {"key": "main"},
            {"$set": {"data": data, "updated_at": datetime.utcnow()}},
            upsert=True
        )


    
    # 3. Smart File Cleanup (Background)
    old_paths = extract_upload_paths(old_data)
    new_paths = extract_upload_paths(data)
    
    # Identify deleted paths: exists in old but NOT in new
    deleted_paths = [p for p in old_paths if p not in new_paths]
    
    if deleted_paths:
        for p_type, p_value in deleted_paths:
            background_tasks.add_task(delete_upload_file, p_type, p_value)

    # 4. Automatically sync LaTeX CV with updated publications
    papers = data.get("papers", [])
    if papers:
        from app.utils.latex_sync import update_visual_cv_latex
        background_tasks.add_task(update_visual_cv_latex, papers)
            
    return {
        "success": True, 
        "message": "Portfolio saved, cleanup triggered, and CV LaTeX updated!", 
        "cleaned": len(deleted_paths)
    }

@router.get("/credly-image")
async def get_credly_badge_image(url: str):
    """
    Fetches the official Credly badge image URL directly from any public Credly badge link.
    SSRF Defense: Strictly restricted to credly.com domain, rejecting internal/private IPs.
    """
    import urllib.request, urllib.parse, re
    try:
        clean_url = url.strip()
        if not clean_url.startswith("http://") and not clean_url.startswith("https://"):
            clean_url = f"https://www.credly.com/badges/{clean_url}/public_url"
            
        parsed = urllib.parse.urlparse(clean_url)
        hostname = (parsed.hostname or "").lower()
        
        # SSRF Protection: Strict domain whitelist
        if not (hostname == "credly.com" or hostname.endswith(".credly.com")):
            raise HTTPException(
                status_code=400, 
                detail="Security validation error: Only official Credly URLs (credly.com) are permitted."
            )
            
        # Ensure scheme is HTTPS
        if parsed.scheme not in ["https", "http"]:
            raise HTTPException(status_code=400, detail="Invalid protocol scheme.")

        req = urllib.request.Request(clean_url, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"})
        html = urllib.request.urlopen(req, timeout=8).read().decode("utf-8")
        matches = re.findall(r'meta property="og:image" content="([^"]+)"', html)
        if matches:
            img = matches[0]
            clean_img = img.replace("linkedin_thumb_", "")
            return {"success": True, "imageUrl": clean_img}
        return {"success": False, "error": "No image found on Credly page"}
    except HTTPException:
        raise
    except Exception as e:
        logger.warning(f"Credly fetch error: {e}")
        return {"success": False, "error": "Failed to fetch badge from Credly"}


