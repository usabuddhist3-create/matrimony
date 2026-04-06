export function getSupabaseErrorMessage(error: unknown) {
  if (!error || typeof error !== "object") {
    return "Something went wrong. Please try again.";
  }

  const maybeError = error as { message?: string };
  const rawMessage = maybeError.message?.toLowerCase() || "";

  if (rawMessage.includes("invalid login credentials")) {
    return "Incorrect email or password.";
  }

  if (rawMessage.includes("email rate limit exceeded")) {
    return "Too many email requests were sent. Please wait and try again later.";
  }

  if (rawMessage.includes("signups not allowed")) {
    return "Email signup is disabled in Supabase settings.";
  }

  if (rawMessage.includes("user already registered")) {
    return "This email is already registered. Please log in instead.";
  }

  if (rawMessage.includes("invalid email")) {
    return "Please enter a valid email address.";
  }

  if (rawMessage.includes("password should be at least")) {
    return "Password is too short.";
  }

  if (rawMessage.includes("row-level security")) {
    return "You do not have permission to perform this action.";
  }

  if (rawMessage.includes("jwt")) {
    return "Your session has expired. Please log in again.";
  }

  return maybeError.message || "Something went wrong. Please try again.";
}
