import { NextRequest, NextResponse } from "next/server";
import pool from "../../../db";
import { getCurrentUser } from "../../auth";


export async function POST(req: NextRequest) {
  const user = getCurrentUser(req);
  if (!user) return NextResponse.json({ ok: false, msg: "未登录" }, { status: 401 });
  if (user.role !== "admin") {
    return NextResponse.json({ ok: false, msg: "无权限新增" }, { status: 403 });
  }

  const { name, student_no, major, phone, user_id } = await req.json();
  const res = await pool.query(
    `INSERT INTO student_info(name, student_no, major, phone, user_id) VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [name, student_no, major, phone, user_id]
  );
  return NextResponse.json({ ok: true, data: res.rows[0] });
}
