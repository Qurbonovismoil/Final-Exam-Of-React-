import axios from "axios";
import { JobItem, normalizeJob } from "../hooks/useJob";
import { unwrapApiData, normalizePagedResult, PagedResult } from "../lib/api-helpers";

// ── Dedicated axios instance ────────────────────────────────────────────────

const jobAxios = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

jobAxios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── API functions ────────────────────────────────────────────────────────────

/** GET /api/Job — list all jobs */
export const getAllJobs = async (): Promise<JobItem[]> => {
  const { data } = await jobAxios.get("/Job");
  const list = unwrapApiData<any[]>(data) ?? [];
  return Array.isArray(list) ? list.map(normalizeJob).filter((j) => j.id > 0) : [];
};

/** GET /api/Job/${id} — single job by real id */
export const getJobById = async (id: number | string): Promise<JobItem> => {
  const { data } = await jobAxios.get(`/Job/${id}`);
  return normalizeJob(unwrapApiData(data));
};

/** GET /api/Job/paged?page=&pageSize= */
export const getPagedJobs = async (
  page: number,
  pageSize: number,
  searchParams: { title?: string; location?: string } = {}
): Promise<PagedResult<JobItem>> => {
  const params: any = { page, pageSize, ...searchParams };
  const isSearch = searchParams.title || searchParams.location;
  const endpoint = isSearch ? "/Job/search" : "/Job/paged";
  const { data } = await jobAxios.get(endpoint, { params });
  const payload = unwrapApiData(data) ?? data ?? {};
  const paged = normalizePagedResult<any>(payload, page);
  return { ...paged, items: paged.items.map(normalizeJob).filter((j) => j.id > 0) };
};

/** GET /api/Job/by-organization/${organizationId} */
export const getJobsByOrganization = async (orgId: number | string): Promise<JobItem[]> => {
  const { data } = await jobAxios.get(`/Job/by-organization/${orgId}`);
  const list = unwrapApiData<any[]>(data) ?? [];
  return Array.isArray(list) ? list.map(normalizeJob).filter((j) => j.id > 0) : [];
};
