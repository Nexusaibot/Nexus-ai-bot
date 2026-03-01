export type User = { id: string; email?: string };

// Intentionally buggy function (for our auto-fix demo)
export function getEmailDomain(user: User): string {
  // BUG: user.email can be undefined -> TypeError when calling split
  return user.email!.split("@")[1];
}
