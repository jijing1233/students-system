import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();
  const r = await pool.query('SELECT role FROM users WHERE username=$1 AND password=$2', [username, password]);
  if (r.rowCount === 1) {
    return NextResponse.json({ ok: true, role: r.rows[0].role });
  }
  return NextResponse.json({ ok: false });
}
