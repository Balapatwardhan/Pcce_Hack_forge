"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    businessName: "",
    category: "",
    ownerName: "",
    ownerEmail: "",
    locations: "",
  });
  const [loading, setLoading] = useState(false);

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      // TODO: call API to create business, auto-setup defaults
      await new Promise((r) => setTimeout(r, 800));
      router.push("/dashboard");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Register your business</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm mb-1">Business name</label>
          <input className="w-full border border-black/[.15] dark:border-white/[.2] rounded px-3 py-2 bg-transparent" value={form.businessName} onChange={update("businessName")} required />
        </div>
        <div>
          <label className="block text-sm mb-1">Category</label>
          <input className="w-full border border-black/[.15] dark:border-white/[.2] rounded px-3 py-2 bg-transparent" value={form.category} onChange={update("category")} placeholder="Grocery, Pharmacy, etc." />
        </div>
        <div>
          <label className="block text-sm mb-1">Owner name</label>
          <input className="w-full border border-black/[.15] dark:border-white/[.2] rounded px-3 py-2 bg-transparent" value={form.ownerName} onChange={update("ownerName")} required />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm mb-1">Owner email</label>
          <input type="email" className="w-full border border-black/[.15] dark:border-white/[.2] rounded px-3 py-2 bg-transparent" value={form.ownerEmail} onChange={update("ownerEmail")} required />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm mb-1">Store location(s)</label>
          <textarea className="w-full border border-black/[.15] dark:border-white/[.2] rounded px-3 py-2 bg-transparent" rows={3} value={form.locations} onChange={update("locations")} placeholder="Comma-separated addresses" />
        </div>
        <div className="md:col-span-2">
          <button type="submit" disabled={loading} className="w-full h-10 rounded bg-foreground text-background disabled:opacity-60">
            {loading ? "Creating business..." : "Create account"}
          </button>
        </div>
      </form>
      <p className="text-sm mt-3 opacity-80">Default settings (currency, tax, POS) will be auto-configured.</p>
    </div>
  );
}


