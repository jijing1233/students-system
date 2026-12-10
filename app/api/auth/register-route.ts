import { NextRequest, NextResponse } from 'next/server';
import pool from '../../db';

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();
  try {
    await pool.query('INSERT INTO users(username,password,role) VALUES ($1,$2,$3)', [username, password, 'student']);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, msg: '用户名已存在' });
  }
}
