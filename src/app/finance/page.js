export default function FinancePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Finance</h1>
      <section>
        <h2 className="font-medium mb-2">Income vs. expenses</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card label="Income" value="$0" />
          <Card label="Expenses" value="$0" />
          <Card label="Profit/Loss" value="$0" />
        </div>
      </section>
      <section>
        <h2 className="font-medium mb-2">Log expense</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input placeholder="Category" className="border rounded px-3 py-2 bg-transparent" />
          <input placeholder="Amount" type="number" step="0.01" className="border rounded px-3 py-2 bg-transparent" />
          <button className="px-3 py-2 rounded border">Add</button>
        </div>
      </section>
      <section>
        <h2 className="font-medium mb-2">Cashflow trend</h2>
        <div className="h-40 border rounded grid place-items-center">
          <span className="opacity-70 text-sm">Graph placeholder</span>
        </div>
      </section>
      <div>
        <button className="px-3 py-2 rounded border">Generate tax-ready report</button>
      </div>
    </div>
  );
}

function Card({ label, value }) {
  return (
    <div className="border rounded p-4">
      <div className="opacity-70 text-sm">{label}</div>
      <div className="text-xl font-semibold">{value}</div>
    </div>
  );
}


