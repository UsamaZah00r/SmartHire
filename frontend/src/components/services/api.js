const BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, { credentials: "include", ...options });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = body.msg || body.error || `Request failed: ${res.status}`;
    throw new Error(msg);
  }
  return body;
}

export async function getProfile() {
  return request("/user/profile", { method: "GET" });
}

export async function updateProfile(formData) {
  return request("/user/createprofile", { method: "POST", body: formData });
}

export async function logout() {
  try {
    await fetch(`${BASE}/user/logout`, { method: "GET", credentials: "include" });
  } catch (err) {
    console.error("logout failed", err);
  }
}

export default { getProfile, updateProfile, logout };


export async function getAllJobs() {
  return request("/jobs", { method: "GET" });
}

export async function getJob(id) {
  return request(`/jobs/${id}`, { method: "GET" });
}

export async function createJob(data) {
  return request(`/jobs`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
}

export async function updateJob(id, data) {
  return request(`/jobs/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
}

export async function deleteJob(id) {
  return request(`/jobs/${id}`, { method: "DELETE" });
}


export async function getAllApplications() {
  return request("/application/all", { method: "GET" });
}


export async function getRecentJobs(limit = 3) {
  const jobs = await getAllJobs();
  return jobs.slice(0, limit); 
}


export async function getAllUsers() {
  return request("/user/all", { method: "GET" });
}

export const jobsApi = { getAllJobs, getJob, createJob, updateJob, deleteJob };
