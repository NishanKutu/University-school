import { apiRequest } from "./client";

export async function fetchContactPageData(signal) {
  const res = await apiRequest("/pages/contact", { method: "GET", signal });
  return res.data;
}

export async function updateContactPageSection(sectionKey, sectionPayload) {
  return apiRequest(`/pages/contact/${sectionKey}`, {
    method: "PATCH",
    body: JSON.stringify(sectionPayload),
  });
}

export async function resetContactPageData() {
  return apiRequest("/pages/contact/reset", {
    method: "POST",
  });
}

// Public form submission
export async function submitContactInquiry(formValues) {
  return apiRequest("/pages/contact/inquiries", {
    method: "POST",
    body: JSON.stringify(formValues),
  });
}

// Admin Inquiries Inbox
export async function fetchContactInquiries(signal) {
  const res = await apiRequest("/pages/contact/inquiries", {
    method: "GET",
    signal,
  });
  return res.data || [];
}

export async function updateContactInquiryStatus(id, status) {
  return apiRequest(`/pages/contact/inquiries/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export async function deleteContactInquiry(id) {
  return apiRequest(`/pages/contact/inquiries/${id}`, {
    method: "DELETE",
  });
}
