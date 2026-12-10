import { NextRequest, NextResponse } from "next/server";
import pool from "../../db";

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();
  const result = await pool.query(
    `SELECT id, username, role FROM users WHERE username = $1 AND password = crypt($2, password)`,
    [username, password]
  );
  if (result.rows.length === 0) {
    return NextResponse.json({ ok: false, message: "账号或密码错误" });
  }
  const user = result.rows[0];
  const res = NextResponse.json({ ok: true, user });
  res.cookies.set("user", JSON.stringify(user), { httpOnly: true, path: "/" });
  return res;
}
