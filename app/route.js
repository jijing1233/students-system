import { NextRequest, NextResponse } from "next/server";
import pool from "../../db";

export async function GET(req: NextRequest) {
  // 可以在这里加登录校验，防止别人直接访问
  const cookie = req.cookies.get("user");
  if (!cookie) {
    return NextResponse.json({ ok: false, message: "未登录" }, { status: 401 });
  }

  const result = await pool.query(`SELECT * FROM students ORDER BY id`);
  return NextResponse.json({ ok: true, data: result.rows });
}
