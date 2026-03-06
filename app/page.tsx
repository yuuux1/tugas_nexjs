export default function Home() {
  return (
    <main style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>Halo! Ini Halaman Home Saya 🎉</h1>
      <p>Selamat datang di aplikasi Next.js pertamaku.</p>
      <nav style={{ marginTop: "1rem" }}>
        <a href="/about" style={{ marginRight: "1rem" }}>→ About</a>
        <a href="/profile">→ Profile</a>
      </nav>
    </main>
  );
}