const API_BASE = '/api';

async function fetchJSON<T>(url: string): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail || `HTTP ${res.status}`);
  }
  return res.json();
}

// ── Stats ─────────────────────────────────────────
export interface PlatformStats {
  vendor_count: number;
  product_count: number;
  total_vendor_rows: number;
  vi_vendor_count: number;
  guard_categories: number;
}
export const getStats = () => fetchJSON<PlatformStats>('/stats');

// ── Guard Categories ──────────────────────────────
export interface GuardCategory {
  code: string;
  label: string;
}
export const getGuardCategories = () => fetchJSON<GuardCategory[]>('/guard/categories');

// ── Normalised vendor / product shape ─────────────
export interface NormalisedVendor {
  _source: 'vi_vendors' | 'vendors';
  _id: string;
  id: number;
  vendor_name: string;
  product_name: string;
  product_url: string;
  vendor_url: string;
  headquarters: string;
  description: string;
  controls: string[];
  guard_categories: { code: string; label: string }[];
  fit_level: string | null;
  confidence: string | null;
  placement: string | null;
  vendor_group: string | null;
  ai_verdict: string | null;
  capability_claims: any[];
  framework_alignments: Record<string, any>;
  validation_stats: Record<string, any>;
  compliance_certifications: any[];
  dimension_coverage: Record<string, any>;
  mitigation_mechanism: Record<string, any>;
  enabling_features: any[];
  workflow_steps: any[];
  incident_id?: number;
}

export interface PaginatedResponse {
  data: NormalisedVendor[];
  page: number;
  page_size: number;
}

// ── Vendors ───────────────────────────────────────
export const getVendors = (params?: { search?: string; page?: number; page_size?: number; source?: string }) => {
  const qs = new URLSearchParams();
  if (params?.search) qs.set('search', params.search);
  if (params?.page !== undefined) qs.set('page', String(params.page));
  if (params?.page_size) qs.set('page_size', String(params.page_size));
  if (params?.source) qs.set('source', params.source);
  return fetchJSON<PaginatedResponse>(`/vendors?${qs}`);
};

export const getVendor = (id: number) => fetchJSON<NormalisedVendor>(`/vendors/${id}`);
export const getVendorByName = (name: string) =>
  fetchJSON<{ data: NormalisedVendor[]; source: string }>(`/vendors/by-name/${encodeURIComponent(name)}`);

// ── Products ──────────────────────────────────────
export const getProducts = (params?: {
  search?: string; page?: number; page_size?: number;
  fit_level?: string; vendor_group?: string;
}) => {
  const qs = new URLSearchParams();
  if (params?.search) qs.set('search', params.search);
  if (params?.page !== undefined) qs.set('page', String(params.page));
  if (params?.page_size) qs.set('page_size', String(params.page_size));
  if (params?.fit_level) qs.set('fit_level', params.fit_level);
  if (params?.vendor_group) qs.set('vendor_group', params.vendor_group);
  return fetchJSON<PaginatedResponse>(`/products?${qs}`);
};

export const getProduct = (id: number) => fetchJSON<NormalisedVendor>(`/products/${id}`);

// ── Search ────────────────────────────────────────
export interface SearchResult {
  rich: NormalisedVendor[];
  production: NormalisedVendor[];
  total: number;
}
export const searchAll = (q: string) => fetchJSON<SearchResult>(`/search?q=${encodeURIComponent(q)}`);
