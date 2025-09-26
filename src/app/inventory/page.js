"use client";
import { useMemo, useState } from "react";

const seed = [
  { id: "P001", name: "Apple", category: "Fruits", price: 1.0, stock: 50 },
  { id: "P002", name: "Banana", category: "Fruits", price: 0.5, stock: 5 },
  { id: "P003", name: "Milk 1L", category: "Dairy", price: 1.2, stock: 0 },
];

export default function InventoryPage() {
  const [products, setProducts] = useState(seed);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);

  const filtered = useMemo(() => {
    let list = products;
    if (filter === "in-stock") list = list.filter((p) => p.stock > 0);
    if (filter === "low-stock") list = list.filter((p) => p.stock > 0 && p.stock <= 5);
    if (filter === "out") list = list.filter((p) => p.stock === 0);
    const q = query.trim().toLowerCase();
    if (q) list = list.filter((p) => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
    return list;
  }, [products, filter, query]);

  function openEditor(p) {
    setEditing(p ?? { id: "", name: "", category: "", price: 0, stock: 0, supplier: "" });
  }

  function saveProduct(p) {
    setProducts((list) => {
      const exists = list.some((x) => x.id === p.id);
      if (exists) return list.map((x) => (x.id === p.id ? p : x));
      return [p, ...list];
    });
    setEditing(null);
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Inventory</h1>
      <div className="flex flex-wrap gap-3 items-center">
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="border rounded px-3 py-2 bg-transparent">
          <option value="all">All</option>
          <option value="in-stock">In stock</option>
          <option value="low-stock">Low stock</option>
          <option value="out">Out of stock</option>
        </select>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" className="border rounded px-3 py-2 bg-transparent" />
        <button className="px-3 py-2 rounded border" onClick={() => openEditor(null)}>Add product</button>
      </div>

      <table className="w-full text-sm border rounded overflow-hidden">
        <thead className="bg-black/[.04] dark:bg-white/[.06]">
          <tr>
            <th className="text-left p-2">ID</th>
            <th className="text-left p-2">Name</th>
            <th className="text-left p-2">Category</th>
            <th className="text-right p-2">Price</th>
            <th className="text-right p-2">Stock</th>
            <th className="p-2"></th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((p) => (
            <tr key={p.id} className="border-t">
              <td className="p-2">{p.id}</td>
              <td className="p-2">{p.name}</td>
              <td className="p-2">{p.category}</td>
              <td className="p-2 text-right">${p.price.toFixed(2)}</td>
              <td className="p-2 text-right {p.stock === 0 ? 'text-red-600' : p.stock <= 5 ? 'text-amber-600' : ''}">{p.stock}</td>
              <td className="p-2 text-right">
                <button className="px-2 py-1 rounded border" onClick={() => openEditor(p)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editing ? (
        <Editor initial={editing} onCancel={() => setEditing(null)} onSave={saveProduct} />
      ) : null}
    </div>
  );
}

function Editor({ initial, onCancel, onSave }) {
  const [p, setP] = useState(initial);

  function update(field, cast) {
    return (e) => setP((v) => ({ ...v, [field]: cast ? cast(e.target.value) : e.target.value }));
  }

  return (
    <div className="p-4 border rounded space-y-3">
      <h3 className="font-medium">{initial?.id ? "Edit product" : "Add product"}</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <input placeholder="ID" value={p.id} onChange={update("id")} className="border rounded px-3 py-2 bg-transparent" />
        <input placeholder="Name" value={p.name} onChange={update("name")} className="border rounded px-3 py-2 bg-transparent" />
        <input placeholder="Category" value={p.category} onChange={update("category")} className="border rounded px-3 py-2 bg-transparent" />
        <input placeholder="Price" type="number" step="0.01" value={p.price} onChange={update("price", Number)} className="border rounded px-3 py-2 bg-transparent" />
        <input placeholder="Stock" type="number" value={p.stock} onChange={update("stock", Number)} className="border rounded px-3 py-2 bg-transparent" />
        <input placeholder="Supplier" value={p.supplier || ""} onChange={update("supplier")} className="border rounded px-3 py-2 bg-transparent" />
      </div>
      <div className="flex gap-2">
        <button className="px-3 py-2 rounded border" onClick={onCancel}>Cancel</button>
        <button className="px-3 py-2 rounded bg-foreground text-background" onClick={() => onSave(p)}>Save</button>
      </div>
    </div>
  );
}


