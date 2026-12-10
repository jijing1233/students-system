import { NextResponse } from "next/server";
import { Pool } from "@neondatabase/serverless";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

export async function GET(req: Request) {
  const userId = req.cookies.get("userId")?.value;
  if (!userId) {
    return NextResponse.json({ ok: false });
  }
  const res = await pool.query(`SELECT id, username, role FROM users WHERE id=$1`, [userId]);
  if (res.rows.length === 0) {
    return NextResponse.json({ ok: false });
  }
  const u = res.rows[0];

  return NextResponse.json({
    ok: true,
    user: { id: u.id, username: u.username, role: u.role }
  });
}
