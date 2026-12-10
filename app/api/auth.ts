import { NextRequest } from "next/server";

export function getCurrentUser(req: NextRequest) {
  const cookie = req.cookies.get("user");
  if (!cookie) return null;
  try {
    return JSON.parse(cookie.value);
  } catch {
    return null;
  }
}
