export function getErrorMessage(error) {
  const data = error?.response?.data;
  if (typeof data === "string") return data;
  if (data?.message) return data.message;
  if (data?.error) return data.error;
  if (error?.message) return error.message;
  return "Something went wrong. Please try again.";
}

export function isLoggedIn() {
  return Boolean(localStorage.getItem("jobportal_token"));
}

export function currentUser() {
  try { return JSON.parse(localStorage.getItem("jobportal_user") || "null"); }
  catch { return null; }
}

export function saveSession(token, profile) {
  localStorage.setItem("jobportal_token", token);
  if (profile) localStorage.setItem("jobportal_user", JSON.stringify(profile));
}

export function logout() {
  localStorage.removeItem("jobportal_token");
  localStorage.removeItem("jobportal_user");
}
