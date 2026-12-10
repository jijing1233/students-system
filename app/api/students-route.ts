import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  const res = await pool.query('SELECT * FROM students ORDER BY id');
  return NextResponse.json(res.rows);
}

export async function POST(req: NextRequest) {
  const { name, sno, major, phone } = await req.json();
  await pool.query('INSERT INTO students(name,sno,major,phone) VALUES ($1,$2,$3,$4)', [name, sno, major, phone]);
  return NextResponse.json({ ok: true });
}
