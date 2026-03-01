export function getEmailDomain(user: User): string {
  if (!user.email) {
  return "unknown";
}

  const parts = user.email.split("@");

  if (parts.length < 2) {
    throw new Error("Invalid email format");
  }

  return parts[1];
}
