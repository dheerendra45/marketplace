"""Supabase client singleton — used by all route handlers."""
from supabase import create_client, Client
from .config import settings

_client: Client | None = None
_admin_client: Client | None = None


def get_supabase() -> Client:
    """Public (anon-key) client for read operations."""
    global _client
    if _client is None:
        if not settings.SUPABASE_URL or not settings.SUPABASE_ANON_KEY:
            raise RuntimeError(
                "Missing SUPABASE_URL or SUPABASE_ANON_KEY. "
                "Copy backend/.env.example to backend/.env and fill in your credentials."
            )
        _client = create_client(settings.SUPABASE_URL, settings.SUPABASE_ANON_KEY)
    return _client


def get_supabase_admin() -> Client:
    """Service-role client for mutations — never expose client-side."""
    global _admin_client
    if _admin_client is None:
        if not settings.SUPABASE_SERVICE_ROLE_KEY:
            raise RuntimeError("Missing SUPABASE_SERVICE_ROLE_KEY for admin operations.")
        _admin_client = create_client(
            settings.SUPABASE_URL, settings.SUPABASE_SERVICE_ROLE_KEY
        )
    return _admin_client
