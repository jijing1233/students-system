"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const router = useRouter();

  const login = async () => {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (data.ok) {
      router.push("/student");
    } else {
      setMsg(data.message);
    }
  };

  return (
    <main style={{ maxWidth: 420, margin: "4rem auto", padding: 20 }}>
      <h2>登录</h2>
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
        <button onClick={login} style={{ width: "100%", padding: 10 }}>登录</button>
        <p style={{ color: "red", marginTop: 8 }}>{msg}</p>
        <p style={{ marginTop: 10 }}>学生新用户：<a href="/register">注册账号</a></p>
      </div>
    </main>
  );
}
