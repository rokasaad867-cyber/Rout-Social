// API error text is untrusted. Only the HTTP status decides what users see.
// Never render response.message, response.errors, or the Axios error message:
// any of them could echo a password, token, email address, or request body.
export function errorMessage(error) {
  const status = error?.response?.status;

  if (status === 400 || status === 422)
    return "Please check the information you entered and try again.";
  if (status === 401)
    return "Authentication failed. Check your credentials or sign in again.";
  if (status === 403) return "You do not have permission to do that.";
  if (status === 404) return "The requested item could not be found.";
  if (status === 409)
    return "This information is already in use or conflicts with an existing item.";
  if (status === 413) return "The selected file is too large.";
  if (status === 429)
    return "Too many requests. Please wait a moment and try again.";
  if (typeof status === "number" && status >= 500)
    return "The service is temporarily unavailable. Please try again later.";

  return "Could not complete the request. Check your connection and try again.";
}
