import { NextResponse } from "next/server";
import { Pool } from "@neondatabase/serverless";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, studentId, major, phone } = body;

    const res = await pool.query(
      `INSERT INTO students (name, student_id, major, phone)
       VALUES ($1, $2, $3, $4) RETURNING id`,
      [name, studentId, major, phone]
    );

    return NextResponse.json({ ok: true, id: res.rows[0].id });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
