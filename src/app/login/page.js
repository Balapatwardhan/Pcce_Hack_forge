"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // TODO: integrate real auth API
      await new Promise((r) => setTimeout(r, 600));
      router.push("/dashboard");
    } catch (err) {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Login</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-black/[.15] dark:border-white/[.2] rounded px-3 py-2 bg-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-black/[.15] dark:border-white/[.2] rounded px-3 py-2 bg-transparent"
            required
          />
        </div>
        {error ? (
          <p className="text-red-600 text-sm">{error}</p>
        ) : null}
        <button
          type="submit"
          disabled={loading}
          className="w-full h-10 rounded bg-foreground text-background disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
      <div className="mt-3">
        <a href="/forgot" className="text-sm underline opacity-80">
          Forgot password?
        </a>
      </div>
    </div>
  );
}


