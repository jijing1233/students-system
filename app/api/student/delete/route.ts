import { NextRequest, NextResponse } from "next/server";
import pool from "../../../db";

export async function POST(req: NextRequest) {
  const { id } = await req.json();
  await pool.query("DELETE FROM students WHERE id = $1", [id]);
  return NextResponse.json({ ok: true });
}
