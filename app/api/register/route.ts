import { NextResponse } from "next/server";
import { Pool } from "@neondatabase/serverless";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();
    // 判断账号是否已经存在
    const exist = await pool.query(`SELECT * FROM users WHERE username=$1`, [username]);
    if (exist.rows.length > 0) {
      return NextResponse.json({ ok: false, msg: "账号已存在" });
    }
    // 新注册用户默认角色 user
    await pool.query(
      `INSERT INTO users(username, password, role) VALUES ($1, $2, $3)`,
      [username, password, "user"]
    );
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, msg: "注册失败" }, { status: 500 });
  }
}
