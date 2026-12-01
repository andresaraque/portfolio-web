import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          fontFamily: "system-ui, sans-serif",
          background: "#f6f4ef",
          color: "#1a1f24",
        }}
      >
        <main style={{ textAlign: "center", padding: "2rem" }}>
          <h1 style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>
            Page not found
          </h1>
          <p style={{ marginBottom: "1.5rem", color: "#5c6670" }}>
            The page you are looking for does not exist.
          </p>
          <Link href="/en" style={{ color: "#0f766e", fontWeight: 600 }}>
            Back to home
          </Link>
        </main>
      </body>
    </html>
  );
}
