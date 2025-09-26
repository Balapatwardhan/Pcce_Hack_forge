export default function SalesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Sales</h1>
      <section>
        <h2 className="font-medium mb-2">Reports</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border rounded p-4">
            <div className="opacity-70 text-sm">Daily</div>
            <div className="text-xl font-semibold">$0</div>
          </div>
          <div className="border rounded p-4">
            <div className="opacity-70 text-sm">Weekly</div>
            <div className="text-xl font-semibold">$0</div>
          </div>
          <div className="border rounded p-4">
            <div className="opacity-70 text-sm">Monthly</div>
            <div className="text-xl font-semibold">$0</div>
          </div>
        </div>
      </section>
      <section>
        <h2 className="font-medium mb-2">Top-selling products</h2>
        <ul className="list-disc ml-5 opacity-80">
          <li>No data yet</li>
        </ul>
      </section>
      <section>
        <h2 className="font-medium mb-2">Channel breakdown</h2>
        <div className="h-40 border rounded grid place-items-center">
          <span className="opacity-70 text-sm">Chart placeholder</span>
        </div>
      </section>
      <div className="flex gap-3">
        <button className="px-3 py-2 rounded border">Export CSV</button>
        <button className="px-3 py-2 rounded border">Export PDF</button>
      </div>
    </div>
  );
}


