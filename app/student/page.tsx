"use client";
import { useState, useEffect } from "react";

type Student = {
  id: number;
  name: string;
  student_Id: string;
  major: string;
  phone: string;
};

export default function StudentPage() {
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState<Student[]>([]);
  const [form, setForm] = useState({ name: "", studentId: "", major: "", phone: "" });
  const [editId, setEditId] = useState<number | null>(null);

  // 拿到当前登录用户身份
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/me", { credentials: "include" });
        const data = await res.json();
        if (data.ok) {
          setRole(data.user.role);
        } else {
          window.location.href = "/login";
        }
      } catch {
        window.location.href = "/login";
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const isAdmin = role === "admin";

  // 加载学生列表（已修正：data.data）
  const loadList = async () => {
    const res = await fetch("/api/list", { credentials: "include" });
    const data = await res.json();
    if (data.ok) setStudents(data.data);
  };

  useEffect(() => {
    if (!loading) loadList();
  }, [loading]);

  const submit = async () => {
    if (!form.name || !form.studentId) return;
    const url = editId ? `/api/update?id=${editId}` : "/api/add";
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (data.ok) {
      setForm({ name: "", studentId: "", major: "", phone: "" });
      setEditId(null);
      loadList();
    }
  };

  const del = async (id: number) => {
    if (!confirm("确定删除？")) return;
    const res = await fetch(`/api/delete?id=${id}`, {
      method: "POST",
      credentials: "include",
    });
    const data = await res.json();
    if (data.ok) loadList();
  };

  const startEdit = (s: Student) => {
    setEditId(s.id);
    setForm({
      name: s.name,
      studentId: s.student_Id,
      major: s.major,
      phone: s.phone,
    });
  };

  if (loading) return <div>加载中...</div>;

  return (
    <div style={{ padding: 32, maxWidth: 900, margin: "0 auto" }}>
      <h2>学生信息管理</h2>
      <p>当前角色：{role}</p>

      {/* 只有管理员才显示新增/编辑表单 */}
      {isAdmin && (
        <div style={{ marginBottom: 20, padding: 16, border: "1px solid #ccc" }}>
          <h3>{editId ? "编辑学生" : "新增学生"}</h3>
          <input
            placeholder="姓名"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={{ margin: 4, padding: 6 }}
          />
          <input
            placeholder="学号"
            value={form.studentId}
            onChange={(e) => setForm({ ...form, studentId: e.target.value })}
            style={{ margin: 4, padding: 6 }}
          />
          <input
            placeholder="专业"
            value={form.major}
            onChange={(e) => setForm({ ...form, major: e.target.value })}
            style={{ margin: 4, padding: 6 }}
          />
          <input
            placeholder="电话"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            style={{ margin: 4, padding: 6 }}
          />
          <button onClick={submit} style={{ margin: 4, padding: 6 }}>
            {editId ? "保存修改" : "添加"}
          </button>
          {editId && (
            <button
              onClick={() => {
                setEditId(null);
                setForm({ name: "", studentId: "", major: "", phone: "" });
              }}
            >
              取消
            </button>
          )}
        </div>
      )}

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th style={{ border: "1px solid #aaa", padding: 8 }}>姓名</th>
            <th style={{ border: "1px solid #aaa", padding: 8 }}>学号</th>
            <th style={{ border: "1px solid #aaa", padding: 8 }}>专业</th>
            <th style={{ border: "1px solid #aaa", padding: 8 }}>电话</th>
            {isAdmin && (
              <th style={{ border: "1px solid #aaa", padding: 8 }}>操作</th>
            )}
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td style={{ border: "1px solid #aaa", padding: 8 }}>{s.name}</td>
              <td style={{ border: "1px solid #aaa", padding: 8 }}>{s.student_Id}</td>
              <td style={{ border: "1px solid #aaa", padding: 8 }}>{s.major}</td>
              <td style={{ border: "1px solid #aaa", padding: 8 }}>{s.phone}</td>
              {isAdmin && (
                <td style={{ border: "1px solid #aaa", padding: 8 }}>
                  <button onClick={() => startEdit(s)}>编辑</button>
                  <button onClick={() => del(s.id)} style={{ marginLeft: 6 }}>
                    删除
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
