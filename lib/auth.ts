export function friendlyAuthError(message: string) {
  const normalized = message.toLowerCase();

  if (normalized.includes("invalid login credentials")) {
    return "Email or password is incorrect.";
  }

  if (normalized.includes("email not confirmed")) {
    return "Check your email and confirm your account before signing in.";
  }

  if (normalized.includes("already registered")) {
    return "An account with this email already exists. Try logging in.";
  }

  if (
    normalized.includes("password") &&
    (normalized.includes("characters") || normalized.includes("weak"))
  ) {
    return "Use a password with at least 8 characters.";
  }

  if (normalized.includes("rate limit") || normalized.includes("too many")) {
    return "Too many attempts. Wait a minute and try again.";
  }

  return message;
}

export function safeNextPath(value: string | null | undefined) {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : "/account";
}

export function getUserAvatarUrl(
  user: { user_metadata?: Record<string, unknown> } | null | undefined,
) {
  const raw = user?.user_metadata?.avatar_url ?? user?.user_metadata?.picture;
  return typeof raw === "string" && /^https?:\/\//i.test(raw) ? raw : null;
}
