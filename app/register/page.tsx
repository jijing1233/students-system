"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const router = useRouter();

  const submit = async () => {
    if (!username || !password) {
      setMsg("用户名、密码不能为空");
      return;
    }
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (data.ok) {
      setMsg("注册成功，跳转登录");
      setTimeout(() => router.push("/login"), 1200);
    } else {
      setMsg(data.message);
    }
  };

  return (
    <main style={{ maxWidth: 420, margin: "4rem auto", padding: 20 }}>
      <h2>学生账号注册</h2>
      <div style={{ marginTop: 16 }}>
        <input
          placeholder="用户名"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: "100%", padding: 8, marginBottom: 8 }}
        />
        <input
          type="password"
          placeholder="密码"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: 8, marginBottom: 8 }}
        />
        <button onClick={submit} style={{ width: "100%", padding: 10 }}>注册</button>
        <p style={{ color: "red", marginTop: 8 }}>{msg}</p>
        <p style={{ marginTop: 10 }}>已有账号？<a href="/login">去登录</a></p>
      </div>
    </main>
  );
}
