'use client';
import { useEffect, useState } from 'react';

type Student = { id: number; name: string; sno: string; major: string; phone: string };

export default function Admin() {
  const [list, setList] = useState<Student[]>([]);
  const [form, setForm] = useState({ name: '', sno: '', major: '', phone: '' });
  const [editId, setEditId] = useState<number | null>(null);

  const load = async () => {
    const r = await fetch('/api/students');
    setList(await r.json());
  };

  const save = async () => {
    if (editId) {
      await fetch(`/api/students/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    } else {
      await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    }
    setEditId(null);
    setForm({ name: '', sno: '', major: '', phone: '' });
    load();
  };

  const del = async (id: number) => {
    await fetch(`/api/students/${id}`, { method: 'DELETE' });
    load();
  };

  const startEdit = (s: Student) => {
    setEditId(s.id);
    setForm(s);
  };

  useEffect(() => { load(); }, []);

  return (
    <div style={{ padding: 30 }}>
      <h2>管理员 - 学生信息管理</h2>
      <div>
        <input placeholder="姓名" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="学号" value={form.sno} onChange={(e) => setForm({ ...form, sno: e.target.value })} />
        <input placeholder="专业" value={form.major} onChange={(e) => setForm({ ...form, major: e.target.value })} />
        <input placeholder="电话" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <button onClick={save}>{editId ? '更新' : '新增'}</button>
      </div>
      <table border={1} style={{ marginTop: 20 }}>
        <thead>
          <tr><th>ID</th><th>姓名</th><th>学号</th><th>专业</th><th>电话</th><th>操作</th></tr>
        </thead>
        <tbody>
          {list.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.sno}</td>
              <td>{s.major}</td>
              <td>{s.phone}</td>
              <td>
                <button onClick={() => startEdit(s)}>编辑</button>
                <button onClick={() => del(s.id)}>删除</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
