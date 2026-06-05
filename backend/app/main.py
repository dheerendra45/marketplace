"""
Attacked.ai Defence Layer — FastAPI Backend
All data fetched live from Supabase. No seed data.
"""
from fastapi import FastAPI, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import httpx
from typing import Optional
from .config import settings
from .scoring import compute_defence_rating, can_surface, SCORE_BANDS, TIER_WEIGHTS

app = FastAPI(title="Attacked.ai Defence Layer API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Supabase REST helper ──────────────────────────────────────────────
SUPABASE_REST = f"{settings.SUPABASE_URL}/rest/v1"
HEADERS = {
    "apikey": settings.SUPABASE_ANON_KEY,
    "Authorization": f"Bearer {settings.SUPABASE_ANON_KEY}",
    "Content-Type": "application/json",
}


async def sb_get(table: str, params: dict | None = None) -> list:
    """GET from Supabase REST API."""
    async with httpx.AsyncClient(timeout=15) as client:
        resp = await client.get(
            f"{SUPABASE_REST}/{table}",
            headers=HEADERS,
            params=params or {},
        )
        if resp.status_code != 200:
            raise HTTPException(status_code=resp.status_code, detail=resp.text)
        return resp.json()


# ── GUARD categories (static, spec-defined) ───────────────────────────
GUARD_CATEGORIES = [
    {"code": "STR", "label": "Strategic"},
    {"code": "OPS", "label": "Operational"},
    {"code": "FIN", "label": "Financial"},
    {"code": "REG", "label": "Regulatory"},
    {"code": "CYB", "label": "Cyber"},
    {"code": "REP", "label": "Reputational"},
    {"code": "PHY", "label": "Physical"},
    {"code": "DAT", "label": "Data"},
    {"code": "TPR", "label": "Third-Party"},
    {"code": "PPL", "label": "People"},
    {"code": "TEC", "label": "Technology"},
    {"code": "GEO", "label": "Geopolitical"},
    {"code": "ENV", "label": "Environmental"},
]

GUARD_MAP = {g["code"]: g["label"] for g in GUARD_CATEGORIES}


def extract_guard_code(control_ref: str) -> str | None:
    """Extract GUARD category code from a control ref like MC-CYB-017."""
    if not control_ref:
        return None
    parts = control_ref.replace("MC-", "").split("-")
    code = parts[0] if parts else None
    return code if code in GUARD_MAP else None


def normalise_vi_vendor(row: dict) -> dict:
    """Normalise a vi_vendors row to a rich product/vendor shape."""
    controls = row.get("covers_controls") or []
    guard_codes = list({extract_guard_code(c) for c in controls if extract_guard_code(c)})

    return {
        "_source": "vi_vendors",
        "_id": f"vi_{row['id']}",
        "id": row["id"],
        "vendor_name": row.get("name") or "Unknown Vendor",
        "product_name": row.get("product_name") or row.get("name") or "Product",
        "product_url": row.get("product_url") or row.get("homepage_url") or "#",
        "vendor_url": row.get("homepage_url") or "#",
        "headquarters": row.get("headquarters") or "Unknown",
        "description": row.get("what_they_do") or "No description available.",
        "controls": controls,
        "guard_categories": [{"code": c, "label": GUARD_MAP.get(c, c)} for c in guard_codes],
        "fit_level": row.get("fit_level"),
        "confidence": row.get("confidence"),
        "placement": row.get("placement"),
        "vendor_group": row.get("vendor_group"),
        "ai_verdict": row.get("ai_verdict"),
        "capability_claims": row.get("capability_claims") or [],
        "framework_alignments": row.get("framework_alignments") or {},
        "validation_stats": row.get("validation_stats") or {},
        "compliance_certifications": row.get("compliance_certifications") or [],
        "dimension_coverage": row.get("dimension_coverage") or {},
        "mitigation_mechanism": row.get("mitigation_mechanism") or {},
        "enabling_features": row.get("enabling_features") or [],
        "workflow_steps": row.get("workflow_steps") or [],
    }


def normalise_vendor(row: dict) -> dict:
    """Normalise a vendors (production) row."""
    coverage = row.get("coverage_note") or ""
    guard_codes = []
    for code in GUARD_MAP:
        if f"MC-{code}" in coverage:
            guard_codes.append(code)

    return {
        "_source": "vendors",
        "_id": f"prod_{row['id']}",
        "id": row["id"],
        "vendor_name": row.get("name") or "Unknown Vendor",
        "product_name": row.get("product") or "Product",
        "product_url": row.get("url") or "#",
        "vendor_url": row.get("url") or "#",
        "headquarters": row.get("headquarters") or "Unknown",
        "description": row.get("coverage_note") or "No description available.",
        "controls": [],
        "guard_categories": [{"code": c, "label": GUARD_MAP.get(c, c)} for c in guard_codes],
        "fit_level": None,
        "confidence": None,
        "placement": None,
        "vendor_group": None,
        "ai_verdict": None,
        "capability_claims": [],
        "framework_alignments": {},
        "validation_stats": {},
        "compliance_certifications": [],
        "dimension_coverage": {},
        "mitigation_mechanism": {},
        "enabling_features": [],
        "workflow_steps": [],
        "incident_id": row.get("incident_id"),
    }


# ══════════════════════════════════════════════════════════════════════
# API ROUTES
# ══════════════════════════════════════════════════════════════════════

@app.get("/api/stats")
async def get_stats():
    """Platform-level aggregated stats."""
    vendors = await sb_get("vendors", {"select": "id", "limit": "10000"})
    vi_vendors = await sb_get("vi_vendors", {"select": "id", "limit": "10000"})

    unique_vendor_names_raw = await sb_get("vendors", {
        "select": "name",
        "limit": "10000",
    })
    unique_names = {v["name"] for v in unique_vendor_names_raw if v.get("name")}

    vi_products = await sb_get("vi_vendors", {
        "select": "product_name",
        "limit": "10000",
    })
    unique_products = {v["product_name"] for v in vi_products if v.get("product_name")}

    return {
        "vendor_count": len(unique_names),
        "product_count": len(unique_products),
        "total_vendor_rows": len(vendors),
        "vi_vendor_count": len(vi_vendors),
        "guard_categories": len(GUARD_CATEGORIES),
    }


@app.get("/api/guard/categories")
async def get_guard_categories():
    """Return the 13 GUARD categories."""
    return GUARD_CATEGORIES


# ── Vendors ───────────────────────────────────────────────────────────

@app.get("/api/vendors")
async def list_vendors(
    search: Optional[str] = Query(None),
    page: int = Query(0, ge=0),
    page_size: int = Query(24, ge=1, le=100),
    source: str = Query("all"),
):
    """List vendors — combines vi_vendors (rich) and vendors (production)."""
    results = []

    if source in ("all", "rich"):
        params = {
            "select": "*",
            "limit": str(page_size),
            "offset": str(page * page_size),
            "order": "id.desc",
        }
        if search:
            params["or"] = f"(name.ilike.%{search}%,product_name.ilike.%{search}%,what_they_do.ilike.%{search}%)"
        else:
            params["product_name"] = "not.is.null"

        vi_data = await sb_get("vi_vendors", params)
        results.extend([normalise_vi_vendor(r) for r in vi_data])

    if source in ("all", "production") and len(results) < page_size:
        remaining = page_size - len(results)
        params = {
            "select": "*",
            "limit": str(remaining),
            "offset": str(max(0, page * page_size - len(results))),
            "order": "id.desc",
        }
        if search:
            params["or"] = f"(name.ilike.%{search}%,product.ilike.%{search}%)"
        else:
            params["name"] = "not.is.null"

        prod_data = await sb_get("vendors", params)
        results.extend([normalise_vendor(r) for r in prod_data])

    return {"data": results, "page": page, "page_size": page_size}


@app.get("/api/vendors/{vendor_id}")
async def get_vendor(vendor_id: int):
    """Single vendor profile by ID (tries vi_vendors first)."""
    vi = await sb_get("vi_vendors", {"select": "*", "id": f"eq.{vendor_id}"})
    if vi:
        return normalise_vi_vendor(vi[0])

    prod = await sb_get("vendors", {"select": "*", "id": f"eq.{vendor_id}"})
    if prod:
        return normalise_vendor(prod[0])

    raise HTTPException(status_code=404, detail="Vendor not found")


@app.get("/api/vendors/by-name/{name}")
async def get_vendor_by_name(name: str):
    """Lookup vendor by name (fuzzy)."""
    vi = await sb_get("vi_vendors", {"select": "*", "name": f"ilike.%{name}%", "limit": "5"})
    if vi:
        return {"data": [normalise_vi_vendor(r) for r in vi], "source": "vi_vendors"}

    prod = await sb_get("vendors", {"select": "*", "name": f"ilike.%{name}%", "limit": "5"})
    if prod:
        return {"data": [normalise_vendor(r) for r in prod], "source": "vendors"}

    raise HTTPException(status_code=404, detail="Vendor not found")


# ── Products ──────────────────────────────────────────────────────────

@app.get("/api/products")
async def list_products(
    search: Optional[str] = Query(None),
    page: int = Query(0, ge=0),
    page_size: int = Query(24, ge=1, le=100),
    fit_level: Optional[str] = Query(None),
    vendor_group: Optional[str] = Query(None),
):
    """List products — normalised from vi_vendors + vendors."""
    params: dict = {
        "select": "*",
        "limit": str(page_size),
        "offset": str(page * page_size),
        "order": "id.desc",
        "product_name": "not.is.null",
    }

    if search:
        del params["product_name"]
        params["or"] = f"(name.ilike.%{search}%,product_name.ilike.%{search}%,what_they_do.ilike.%{search}%)"
    if fit_level:
        params["fit_level"] = f"eq.{fit_level}"
    if vendor_group:
        params["vendor_group"] = f"eq.{vendor_group}"

    vi_data = await sb_get("vi_vendors", params)
    results = [normalise_vi_vendor(r) for r in vi_data]

    # Fill from production table if needed
    if len(results) < page_size:
        remaining = page_size - len(results)
        prod_params: dict = {
            "select": "*",
            "limit": str(remaining),
            "order": "id.desc",
            "name": "not.is.null",
        }
        if search:
            del prod_params["name"]
            prod_params["or"] = f"(name.ilike.%{search}%,product.ilike.%{search}%)"

        prod_data = await sb_get("vendors", prod_params)
        results.extend([normalise_vendor(r) for r in prod_data])

    return {"data": results, "page": page, "page_size": page_size}


@app.get("/api/products/{product_id}")
async def get_product(product_id: int):
    """Single product detail."""
    vi = await sb_get("vi_vendors", {"select": "*", "id": f"eq.{product_id}"})
    if vi:
        return normalise_vi_vendor(vi[0])

    prod = await sb_get("vendors", {"select": "*", "id": f"eq.{product_id}"})
    if prod:
        return normalise_vendor(prod[0])

    raise HTTPException(status_code=404, detail="Product not found")


# ── Search ────────────────────────────────────────────────────────────

@app.get("/api/search")
async def search(q: str = Query(..., min_length=1)):
    """Search across vendors and products."""
    vi_data = await sb_get("vi_vendors", {
        "select": "id,name,product_name,what_they_do,homepage_url,fit_level,headquarters",
        "or": f"(name.ilike.%{q}%,product_name.ilike.%{q}%,what_they_do.ilike.%{q}%)",
        "limit": "20",
    })
    prod_data = await sb_get("vendors", {
        "select": "id,name,product,url,headquarters",
        "or": f"(name.ilike.%{q}%,product.ilike.%{q}%)",
        "limit": "20",
    })
    return {
        "rich": [normalise_vi_vendor(r) for r in vi_data],
        "production": [normalise_vendor(r) for r in prod_data],
        "total": len(vi_data) + len(prod_data),
    }


# ── Scoring ───────────────────────────────────────────────────────────

@app.get("/api/scoring/bands")
async def get_scoring_bands():
    return {"bands": SCORE_BANDS, "tier_weights": TIER_WEIGHTS}


@app.post("/api/scoring/compute")
async def compute_rating(body: dict):
    """Compute defence rating from evidence + controls."""
    evidence = body.get("evidence_items", [])
    controls = body.get("adaptive_controls", [])
    categories = body.get("guard_categories", [])
    rating = compute_defence_rating(evidence, controls, categories)
    return rating
