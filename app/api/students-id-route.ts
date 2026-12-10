import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const { name, sno, major, phone } = await req.json();
  await pool.query('UPDATE students SET name=$1,sno=$2,major=$3,phone=$4 WHERE id=$5', [name, sno, major, phone, params.id]);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  await pool.query('DELETE FROM students WHERE id=$1', [params.id]);
  return NextResponse.json({ ok: true });
}
