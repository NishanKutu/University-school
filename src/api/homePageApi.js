import { apiRequest } from "./client";

// Public: Fetch all 8 Home Page sections
export async function fetchHomePageData(signal) {
  const res = await apiRequest("/pages/home", { signal });
  return res?.data ?? null;
}

// Admin: Save the entire Home Page document
export async function updateHomePageData(fullPayload) {
  return apiRequest("/pages/home", {
    method: "PUT",
    body: JSON.stringify(fullPayload),
  });
}

// Admin: Save a single Home Page section (e.g. "heroData", "courseData")
export async function updateHomePageSection(sectionKey, sectionData) {
  return apiRequest(`/pages/home/${sectionKey}`, {
    method: "PATCH",
    body: JSON.stringify(sectionData),
  });
}

// Admin: Reset Home Page back to factory seed defaults
export async function resetHomePageData() {
  return apiRequest("/pages/home/reset", {
    method: "POST",
  });
}
