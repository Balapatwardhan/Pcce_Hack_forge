"use client";
import { useMemo, useState } from "react";

const sampleProducts = [
  { id: "P001", name: "Apple", price: 1.0 },
  { id: "P002", name: "Banana", price: 0.5 },
  { id: "P003", name: "Milk 1L", price: 1.2 },
];

export default function POSPage() {
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [paymentMode, setPaymentMode] = useState("cash");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sampleProducts;
    return sampleProducts.filter(
      (p) =>
        p.id.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q)
    );
  }, [query]);

  function addToCart(product) {
    setCart((c) => {
      const existing = c.find((i) => i.id === product.id);
      if (existing) {
        return c.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...c, { ...product, qty: 1 }];
    });
  }

  function updateQty(id, qty) {
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)));
  }

  const subtotal = useMemo(() => cart.reduce((s, i) => s + i.price * i.qty, 0), [cart]);

  function checkout() {
    // TODO: create sale, sync to /sales & /finance
    alert(`Paid ${paymentMode.toUpperCase()} - Total $${subtotal.toFixed(2)}`);
    setCart([]);
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <h1 className="text-2xl font-semibold mb-3">Point of Sale</h1>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name / ID / barcode"
          className="w-full border border-black/[.15] dark:border-white/[.2] rounded px-3 py-2 bg-transparent mb-3"
        />
        <ul className="divide-y border rounded">
          {results.map((p) => (
            <li key={p.id} className="flex items-center justify-between p-3">
              <div>
                <div className="font-medium">{p.name}</div>
                <div className="text-sm opacity-80">{p.id} · ${p.price.toFixed(2)}</div>
              </div>
              <button className="px-3 py-1 rounded border" onClick={() => addToCart(p)}>Add</button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="font-medium mb-2">Cart</h2>
        <div className="border rounded">
          {cart.length === 0 ? (
            <div className="p-3 opacity-70 text-sm">No items yet.</div>
          ) : (
            cart.map((i) => (
              <div key={i.id} className="flex items-center justify-between p-3 border-b last:border-b-0">
                <div className="mr-2">
                  <div className="font-medium">{i.name}</div>
                  <div className="text-sm opacity-80">${i.price.toFixed(2)}</div>
                </div>
                <input
                  type="number"
                  min={1}
                  value={i.qty}
                  onChange={(e) => updateQty(i.id, Number(e.target.value))}
                  className="w-20 border rounded px-2 py-1 bg-transparent"
                />
              </div>
            ))
          )}
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="opacity-80">Subtotal</span>
            <span className="font-semibold">${subtotal.toFixed(2)}</span>
          </div>
          <div>
            <label className="block text-sm mb-1">Payment mode</label>
            <select
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value)}
              className="w-full border rounded px-3 py-2 bg-transparent"
            >
              <option value="cash">Cash</option>
              <option value="card">Card</option>
              <option value="upi">UPI</option>
            </select>
          </div>
          <button disabled={cart.length === 0} onClick={checkout} className="w-full h-10 rounded bg-foreground text-background disabled:opacity-60">
            Checkout & Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
}


