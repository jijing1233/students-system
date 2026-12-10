import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: 30 }}>
      <h1>学生信息管理系统</h1>
      <Link href="/login" style={{ display: "inline-block", marginTop: 20 }}>
        前往登录
      </Link>
    </main>
  );
}
