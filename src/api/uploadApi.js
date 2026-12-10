const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function uploadImageToCloudinary(
  file,
  folder = "stellar_academy/cms",
) {
  const token = localStorage.getItem("admin_token");
  const formData = new FormData();
  formData.append("image", file);
  formData.append("folder", folder);

  const response = await fetch(`${API_BASE}/upload`, {
    method: "POST",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: formData,
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok || !payload?.url) {
    throw new Error(
      payload?.message || `Image upload failed (${response.status})`,
    );
  }

  return payload; // { success: true, url, publicId }
}
