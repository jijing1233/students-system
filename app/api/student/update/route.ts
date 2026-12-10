import { NextRequest, NextResponse } from "next/server";
import pool from "../../../db";

export async function POST(req: NextRequest) {
  const { id, name, sno, major, phone } = await req.json();
  await pool.query(
    "UPDATE students SET name=$1, sno=$2, major=$3, phone=$4 WHERE id=$5",
    [name, sno, major, phone, id]
  );
  return NextResponse.json({ ok: true });
}