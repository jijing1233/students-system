import { NextRequest, NextResponse } from "next/server";
import pool from "../../../db";
import { getCurrentUser } from "../../auth";

export async function GET(req: NextRequest) {
  const user = getCurrentUser(req);
  if (!user) return NextResponse.json({ ok: false, msg: "未登录" }, { status: 401 });

  let rows;
  if (user.role === "admin") {
    const res = await pool.query("SELECT * FROM student_info");
    rows = res.rows;
  } else {
    const res = await pool.query("SELECT * FROM student_info WHERE user_id = $1", [user.id]);
    rows = res.rows;
  }
  return NextResponse.json({ ok: true, data: rows });
}
