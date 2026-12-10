import { NextResponse } from "next/server";
import { Pool } from "@neondatabase/serverless";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();
    // 只根据用户名查询，密码不在SQL里匹配，后端JS对比字符串
    const result = await pool.query(`SELECT * FROM users WHERE username=$1`, [username]);

    if (result.rows.length === 0) {
      return NextResponse.json({ ok: false, msg: "账号不存在" });
    }

    const user = result.rows[0];
    if (user.password !== password) {
      return NextResponse.json({ ok: false, msg: "密码错误" });
    }

    const response = NextResponse.json({
      ok: true,
      user: { id: user.id, username: user.username, role: user.role }
    });
    response.cookies.set("userId", user.id, { httpOnly: true, path: "/" });
    return response;
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
