const BASE_URL = "http://localhost:8080";

const getHeaders = (extra = {}) => ({
  "Content-Type": "application/json",
  "X-User-Id": localStorage.getItem("userId") || "",
  ...extra,
});

export const api = {
  get: (path) =>
    fetch(`${BASE_URL}${path}`, {
      method: "GET",
      headers: getHeaders(),
      credentials: "include",
    }),

  post: (path, body) =>
    fetch(`${BASE_URL}${path}`, {
      method: "POST",
      headers: getHeaders(),
      credentials: "include",
      body: JSON.stringify(body),
    }),

  put: (path, body) =>
    fetch(`${BASE_URL}${path}`, {
      method: "PUT",
      headers: getHeaders(),
      credentials: "include",
      body: JSON.stringify(body),
    }),

  delete: (path) =>
    fetch(`${BASE_URL}${path}`, {
      method: "DELETE",
      headers: getHeaders(),
      credentials: "include",
    }),

  // For file upload — NO Content-Type header
  upload: (path, formData) =>
    fetch(`${BASE_URL}${path}`, {
      method: "POST",
      headers: {
        "X-User-Id": localStorage.getItem("userId") || "",
      },
      credentials: "include",
      body: formData,
    }),
};
