"""
Defence Rating scoring engine.
Pure functions — no DB access, no side effects.

CRITICAL RULES:
  - AI NEVER returns a score. This module is the ONLY source of Defence Ratings.
  - Paid tier (bronze/silver/gold) NEVER affects the Defence Rating.
"""
from typing import Any

# Evidence credit factors
TIER_WEIGHTS: dict[str, float] = {
    "E1": 1.00,  # Independent audit / cert / red-team
    "E2": 0.85,  # Named customer deployment
    "E3": 0.70,  # Analyst recognition
    "E4": 0.50,  # Vendor self-attestation
    "E5": 0.20,  # Marketing claim
}

# Dimension weights
DIMENSION_WEIGHTS: dict[str, float] = {
    "control_fit": 0.30,
    "evidence_strength": 0.25,
    "demonstrated_efficacy": 0.20,
    "deployment_maturity": 0.15,
    "independent_corroboration": 0.10,
}

# Score bands
SCORE_BANDS: list[dict[str, Any]] = [
    {"min": 85, "max": 100, "label": "Authoritative"},
    {"min": 70, "max": 84, "label": "Proven"},
    {"min": 60, "max": 69, "label": "Eligible"},
    {"min": 40, "max": 59, "label": "Sub-floor"},
    {"min": 0, "max": 39, "label": "Insufficient"},
]


def get_score_band(score: int) -> str:
    """Map a 0-100 score to its band label."""
    for band in SCORE_BANDS:
        if band["min"] <= score <= band["max"]:
            return band["label"]
    return "Insufficient"


def compute_evidence_strength(evidence_items: list[dict]) -> float:
    """Weighted average of evidence tiers (0-100)."""
    if not evidence_items:
        return 0.0
    total_weight = 0.0
    weighted_sum = 0.0
    for item in evidence_items:
        tier = item.get("tier", "E5")
        weight = TIER_WEIGHTS.get(tier, 0.20)
        verified = 1.0 if item.get("verified", False) else 0.5
        total_weight += 1.0
        weighted_sum += weight * verified * 100
    return round(weighted_sum / total_weight, 1) if total_weight else 0.0


def compute_control_fit(adaptive_controls: list[dict], guard_categories: list[dict]) -> float:
    """Score based on breadth and depth of control coverage."""
    if not adaptive_controls:
        return 0.0
    control_count = len(adaptive_controls)
    category_count = len(guard_categories) if guard_categories else 0
    # Up to 15 controls = 100%; categories add bonus
    base = min(control_count / 15 * 80, 80)
    category_bonus = min(category_count / 13 * 20, 20)
    return round(base + category_bonus, 1)


def compute_defence_rating(
    evidence_items: list[dict],
    adaptive_controls: list[dict],
    guard_categories: list[dict] | None = None,
) -> dict:
    """
    Compute the overall Defence Rating.

    Returns: { overall: int, per_dimension: {}, score_band: str }
    """
    guard_categories = guard_categories or []

    dimensions = {
        "control_fit": compute_control_fit(adaptive_controls, guard_categories),
        "evidence_strength": compute_evidence_strength(evidence_items),
        "demonstrated_efficacy": min(
            len([e for e in evidence_items if e.get("tier") in ("E1", "E2")]) * 25, 100
        ),
        "deployment_maturity": min(
            len([e for e in evidence_items if e.get("verified")]) * 20, 100
        ),
        "independent_corroboration": min(
            len([e for e in evidence_items if e.get("tier") == "E1"]) * 50, 100
        ),
    }

    overall = sum(
        dimensions[dim] * weight for dim, weight in DIMENSION_WEIGHTS.items()
    )
    overall = round(min(overall, 100))

    return {
        "overall": overall,
        "per_dimension": dimensions,
        "score_band": get_score_band(overall),
    }


def can_surface(product: dict) -> bool:
    """
    Minimum-to-surface bar (HARD RULE):
    1. what_it_does must be present
    2. At least one adaptive_control
    3. At least one evidence item above E5 that is verified
    """
    what_it_does = product.get("what_it_does") or product.get("what_they_do") or ""
    controls = product.get("adaptive_controls") or product.get("covers_controls") or []
    evidence = product.get("evidence") or []

    return bool(
        len(what_it_does) > 0
        and len(controls) >= 1
        and any(e.get("tier") != "E5" and e.get("verified") for e in evidence)
    )
