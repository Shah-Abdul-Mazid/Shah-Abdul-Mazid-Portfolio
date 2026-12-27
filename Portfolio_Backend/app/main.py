import asyncio
import os
from datetime import datetime, timezone
from html import escape

import cloudinary
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.openapi.docs import (
    get_redoc_html,
    get_swagger_ui_html,
    get_swagger_ui_oauth2_redirect_html,
)
from fastapi.responses import HTMLResponse, JSONResponse, Response

from app.api.v1.endpoints import admin, agent, analytics, cv, messages, portfolio, upload
from app.config import settings
from app.db import close_mongo_connection, connect_to_mongo
from app.middleware.security import SecurityMiddleware

app = FastAPI(title=settings.PROJECT_NAME)

# --- 1. DEFENSIVE SECURITY & RATE LIMITING MIDDLEWARE ---
app.add_middleware(SecurityMiddleware)

# --- 2. HARDENED CORS CONFIGURATION ---
env_origins = [
    o.strip() for o in os.getenv("ALLOWED_ORIGINS", "").split(",") if o.strip()
]
allowed_origins = [
    "http://localhost:5173",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:3000",
    "https://shahabdulmazid.com",
    "https://www.shahabdulmazid.com",
    "https://shah-abdul-mazid.vercel.app",
    "https://shahabdulmazidezan.me",
    "https://www.shahabdulmazidezan.me",
    "https://shah-abdul-mazid-portfolio.onrender.com",
]
for origin in env_origins:
    if origin not in allowed_origins:
        allowed_origins.append(origin)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_origin_regex=r"https://shah-abdul-mazid(-[a-z0-9-]+)?\.vercel\.app",
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
    allow_headers=["Content-Type", "Authorization", "X-CSRF-Token", "X-Requested-With"],
    expose_headers=["Retry-After"],
)


# --- 2. DB EVENTS ---
@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()


@app.on_event("shutdown")
async def shutdown_db_client():
    await close_mongo_connection()


# --- 3. CLOUDINARY CONFIG ---
if settings.CLOUDINARY_URL:
    # Use the combined URL automatically
    cloudinary.config(cloudinary_url=settings.CLOUDINARY_URL, secure=True)
    print("[FastAPI] Cloudinary Configured via CLOUDINARY_URL!")
elif settings.is_cloudinary_configured:
    # Use individual keys
    cloudinary.config(
        cloud_name=settings.CLOUDINARY_CLOUD_NAME,
        api_key=settings.CLOUDINARY_API_KEY,
        api_secret=settings.CLOUDINARY_API_SECRET,
        secure=True,
    )
    print("[FastAPI] Cloudinary Configured via Individual Keys!")
else:
    print("[WARNING] [FastAPI] Cloudinary is NOT configured. Uploads will fail!")

# --- 4. API ROUTING (Professional Modular Structure) ---
# Each piece of your portfolio is now in its own dedicated file
app.include_router(portfolio.router, prefix="/api/portfolio", tags=["Portfolio"])
app.include_router(cv.router, prefix="/api/cv", tags=["CV"])
app.include_router(admin.router, prefix="/api/admin", tags=["Admin Auth"])
app.include_router(analytics.router, prefix="/api/analytics", tags=["Analytics"])
app.include_router(messages.router, prefix="/api/messages", tags=["Messages"])
app.include_router(upload.router, prefix="/api/upload", tags=["Uploads"])
app.include_router(agent.router, prefix="/api/agent", tags=["AI Agent"])


# --- 5. CORE ENDPOINTS ---
@app.get("/health")
@app.get("/api/v1/health")
@app.get("/api/health")
async def health():
    # Attempt a simple ping to verify MongoDB
    try:
        from app.db import get_database

        db_inst = get_database()
        if db_inst is not None:
            # Basic command with timeout to verify connection
            await asyncio.wait_for(db_inst.command("ping"), timeout=2.0)
            db_status = "Connected"
        else:
            db_status = "Disconnected"
    except Exception:
        db_status = "Error"

    # Cloudinary check (simple validation of config)
    try:
        if settings.is_cloudinary_configured:
            cloudinary_status = "Configured"
        else:
            cloudinary_status = "Missing Config"
    except Exception:
        cloudinary_status = "Error"

    return {
        "status": "online",
        "database": db_status,
        "cloudinary": cloudinary_status,
        "engine": "FastAPI Professional Migration Complete",
    }


@app.get("/version")
async def get_version():
    return {
        "version": "1.1.0-MODULAR",
        "engine": "FastAPI Professional Migration",
        "status": "Production-Hardened",
    }


@app.get("/")
async def root():
    return {"message": "Welcome to the Portfolio & AI Agent Backend API"}


# --- 6. ROCK-SOLID API DOCUMENTATION ENDPOINTS ---
def _generate_swagger_ui(openapi_path: str = "/openapi.json"):
    return HTMLResponse(f"""<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{settings.PROJECT_NAME} - Swagger UI</title>
    <link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.18.2/swagger-ui.min.css" />
    <link rel="icon" type="image/png" href="https://fastapi.tiangolo.com/img/favicon.png" />
    <style>
        html {{ box-sizing: border-box; overflow-y: scroll; }}
        *, *:before, *:after {{ box-sizing: inherit; }}
        body {{ margin: 0; background: #0b1120; }}
        .swagger-ui {{ color: #e2e8f0; }}
        .swagger-ui .topbar {{ display: none; }}
    </style>
</head>
<body>
    <div id="swagger-ui"></div>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.18.2/swagger-ui-bundle.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.18.2/swagger-ui-standalone-preset.min.js"></script>
    <script>
    window.onload = function() {{
        window.ui = SwaggerUIBundle({{
            url: '{openapi_path}',
            dom_id: '#swagger-ui',
            deepLinking: true,
            presets: [
                SwaggerUIBundle.presets.apis,
                SwaggerUIStandalonePreset
            ],
            layout: "BaseLayout"
        }});
    }};
    </script>
</body>
</html>""")


@app.get("/docs", include_in_schema=False)
async def swagger_docs():
    return _generate_swagger_ui("/openapi.json")


@app.get("/api/docs", include_in_schema=False)
async def api_swagger_docs():
    return _generate_swagger_ui("/api/openapi.json")


@app.get("/redoc", include_in_schema=False)
async def redoc_html():
    return get_redoc_html(
        openapi_url="/openapi.json",
        title=f"{settings.PROJECT_NAME} - ReDoc",
        redoc_js_url="https://cdnjs.cloudflare.com/ajax/libs/redoc/2.1.5/redoc.standalone.js",
    )


@app.get("/api/redoc", include_in_schema=False)
async def api_redoc_html():
    return get_redoc_html(
        openapi_url="/api/openapi.json",
        title=f"{settings.PROJECT_NAME} - ReDoc",
        redoc_js_url="https://cdnjs.cloudflare.com/ajax/libs/redoc/2.1.5/redoc.standalone.js",
    )


@app.get("/openapi.json", include_in_schema=False)
@app.get("/api/openapi.json", include_in_schema=False)
async def openapi_schema():
    return JSONResponse(app.openapi())


SITEMAP_URLS = [
    {
        "loc": "https://shahabdulmazidezan.me/home",
        "priority": "1.0",
        "changefreq": "Weekly",
    },
    {
        "loc": "https://shahabdulmazidezan.me/profile",
        "priority": "0.9",
        "changefreq": "Monthly",
    },
    {
        "loc": "https://shahabdulmazidezan.me/skills",
        "priority": "0.8",
        "changefreq": "Monthly",
    },
    {
        "loc": "https://shahabdulmazidezan.me/publications",
        "priority": "0.9",
        "changefreq": "Monthly",
    },
    {
        "loc": "https://shahabdulmazidezan.me/projects",
        "priority": "0.9",
        "changefreq": "Weekly",
    },
    {
        "loc": "https://shahabdulmazidezan.me/references",
        "priority": "0.8",
        "changefreq": "Monthly",
    },
    {
        "loc": "https://shahabdulmazidezan.me/contacts",
        "priority": "0.8",
        "changefreq": "Monthly",
    },
    {
        "loc": "https://shahabdulmazidezan.me/resume",
        "priority": "0.7",
        "changefreq": "Monthly",
    },
]


@app.get("/sitemap.xml", include_in_schema=False)
async def sitemap_xml(request: Request, raw: str | None = None):
    lastmod = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")
    accept = (request.headers.get("accept") or "").lower()
    ua = (request.headers.get("user-agent") or "").lower()
    is_crawler = any(
        bot in ua
        for bot in (
            "googlebot",
            "bingbot",
            "slurp",
            "duckduckbot",
            "baiduspider",
            "yandex",
            "applebot",
            "curl",
            "wget",
            "python-requests",
            "httpx",
        )
    )

    if raw == "1" or is_crawler or "text/html" not in accept:
        url_entries = "\n".join(
            f"""  <url>
    <loc>{escape(item["loc"])}</loc>
    <lastmod>{lastmod}</lastmod>
    <changefreq>{item["changefreq"].lower()}</changefreq>
    <priority>{item["priority"]}</priority>
  </url>"""
            for item in SITEMAP_URLS
        )
        xml_content = f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
{url_entries}
</urlset>"""
        return Response(
            content=xml_content, media_type="application/xml; charset=utf-8"
        )

    rows_html = "\n".join(
        f"""          <tr>
            <td><a class="url-link" href="{escape(item["loc"])}">{escape(item["loc"])}</a></td>
            <td><span class="priority-pill">{escape(item["priority"])}</span></td>
            <td>{escape(item["changefreq"])}</td>
            <td>{lastmod}</td>
          </tr>"""
        for item in SITEMAP_URLS
    )
    count = len(SITEMAP_URLS)
    html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>XML Sitemap - SHAH ABDUL MAZID</title>
  <style>
    :root {{ color-scheme: dark; }}
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    body {{
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Plus Jakarta Sans", sans-serif;
      background: #060911;
      color: #e2e8f0;
      min-height: 100vh;
      padding: 40px 20px;
      line-height: 1.5;
    }}
    .wrap {{ max-width: 960px; margin: 0 auto; }}
    .header-card {{
      background: #0c1220;
      border: 1px solid #1e293b;
      border-radius: 14px;
      padding: 28px 30px 22px;
      margin-bottom: 22px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
    }}
    .badges-row {{
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 18px;
    }}
    .badge-std {{
      display: inline-flex;
      align-items: center;
      padding: 4px 12px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      color: #60a5fa;
      background: rgba(59, 130, 246, 0.12);
      border: 1px solid rgba(59, 130, 246, 0.28);
    }}
    .badge-count {{
      display: inline-flex;
      align-items: center;
      padding: 4px 12px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      color: #34d399;
      background: rgba(16, 185, 129, 0.12);
      border: 1px solid rgba(16, 185, 129, 0.28);
    }}
    h1 {{
      font-size: 26px;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #f8fafc;
      margin-bottom: 8px;
    }}
    .desc {{ font-size: 14px; color: #94a3b8; margin-bottom: 22px; }}
    .desc .domain {{ color: #38bdf8; font-weight: 600; }}
    .header-footer {{
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      padding-top: 18px;
      border-top: 1px solid #1e293b;
    }}
    .credit {{ font-size: 13px; color: #94a3b8; }}
    .credit strong {{ color: #f8fafc; font-weight: 700; }}
    .btn-group {{ display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }}
    .btn {{
      display: inline-flex;
      align-items: center;
      padding: 6px 14px;
      border-radius: 8px;
      font-size: 12.5px;
      font-weight: 600;
      text-decoration: none;
      color: #7dd3fc;
      background: rgba(56, 189, 248, 0.08);
      border: 1px solid rgba(56, 189, 248, 0.22);
      transition: all 0.2s ease;
    }}
    .btn:hover {{
      background: rgba(56, 189, 248, 0.18);
      border-color: rgba(56, 189, 248, 0.45);
      color: #e0f2fe;
    }}
    .table-card {{
      background: #0c1220;
      border: 1px solid #1e293b;
      border-radius: 14px;
      overflow: hidden;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
    }}
    table {{ width: 100%; border-collapse: collapse; text-align: left; }}
    thead th {{
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #64748b;
      padding: 14px 20px;
      background: rgba(15, 23, 42, 0.6);
      border-bottom: 1px solid #1e293b;
    }}
    tbody td {{
      padding: 14px 20px;
      font-size: 13.5px;
      color: #cbd5e1;
      border-bottom: 1px solid rgba(30, 41, 59, 0.6);
    }}
    tbody tr:last-child td {{ border-bottom: none; }}
    tbody tr:hover {{ background: rgba(56, 189, 248, 0.04); }}
    .url-link {{ color: #38bdf8; text-decoration: none; font-weight: 500; word-break: break-all; }}
    .url-link:hover {{ text-decoration: underline; color: #7dd3fc; }}
    .priority-pill {{
      display: inline-block;
      padding: 2px 9px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      color: #60a5fa;
      background: rgba(59, 130, 246, 0.14);
      border: 1px solid rgba(59, 130, 246, 0.25);
    }}
    .bottom-meta {{
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin-top: 16px;
      padding: 0 4px;
      font-size: 12px;
      color: #64748b;
    }}
    .bottom-meta .brand {{ color: #38bdf8; font-weight: 600; }}
    @media (max-width: 680px) {{
      body {{ padding: 20px 12px; }}
      .header-card {{ padding: 20px 18px; }}
      thead th, tbody td {{ padding: 12px; font-size: 12.5px; }}
    }}
  </style>
</head>
<body>
  <div class="wrap">
    <div class="header-card">
      <div class="badges-row">
        <span class="badge-std">Sitemaps 0.9 Standard</span>
        <span class="badge-count">{count} Canonical Public URLs</span>
      </div>
      <h1>ENGR. SHAH ABDUL MAZID - XML Sitemap</h1>
      <p class="desc">
        Public crawler index for <span class="domain">shahabdulmazidezan.me</span> . Private dashboard and internal API endpoints are excluded.
      </p>
      <div class="header-footer">
        <div class="credit">
          Engineered by <strong>ENGR. SHAH ABDUL MAZID</strong> (AI &amp; ML Engineer)
        </div>
        <div class="btn-group">
          <a class="btn" href="https://shahabdulmazidezan.me/home">Portfolio</a>
          <a class="btn" href="https://github.com/Shah-Abdul-Mazid" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a class="btn" href="https://www.linkedin.com/in/shahabdulmazid" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a class="btn" href="/sitemap.xml?raw=1">Raw XML</a>
        </div>
      </div>
    </div>

    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>URL</th>
            <th>Priority</th>
            <th>Change Freq</th>
            <th>Last Modified</th>
          </tr>
        </thead>
        <tbody>
{rows_html}
        </tbody>
      </table>
    </div>

    <div class="bottom-meta">
      <span>Generated for <span class="brand">ENGR. SHAH ABDUL MAZID</span></span>
      <span>Search crawlers automatically receive application/xml</span>
    </div>
  </div>
</body>
</html>"""
    return HTMLResponse(content=html_content)


if __name__ == "__main__":
    import uvicorn

    # Same port as Node for zero-change frontend compatibility
    uvicorn.run("app.main:app", host="0.0.0.0", port=3001, reload=True)
