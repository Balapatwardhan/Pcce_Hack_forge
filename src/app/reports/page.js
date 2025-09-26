export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Reports</h1>
      <section>
        <h2 className="font-medium mb-2">Custom report</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <select className="border rounded px-3 py-2 bg-transparent">
            <option>Sales</option>
            <option>Inventory</option>
            <option>Finance</option>
            <option>Customers</option>
          </select>
          <input type="date" className="border rounded px-3 py-2 bg-transparent" />
          <input type="date" className="border rounded px-3 py-2 bg-transparent" />
          <button className="px-3 py-2 rounded border">Run</button>
        </div>
      </section>
      <section>
        <h2 className="font-medium mb-2">Results</h2>
        <div className="h-40 border rounded grid place-items-center">
          <span className="opacity-70 text-sm">Table/Chart placeholder</span>
        </div>
      </section>
      <section>
        <h2 className="font-medium mb-2">AI recommendations</h2>
        <ul className="list-disc ml-5 opacity-80">
          <li>Stock up on X before Diwali</li>
        </ul>
      </section>
    </div>
  );
}


