import { apiRequest } from "./client";

export async function fetchEventsPageData(signal) {
  const res = await apiRequest("/pages/events", { method: "GET", signal });
  return res.data;
}

export async function updateEventsPageData(payload) {
  return apiRequest("/pages/events", {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function updateEventsPageSection(sectionKey, sectionPayload) {
  return apiRequest(`/pages/events/${sectionKey}`, {
    method: "PATCH",
    body: JSON.stringify(sectionPayload),
  });
}

export async function resetEventsPageData() {
  return apiRequest("/pages/events/reset", {
    method: "POST",
  });
}
