export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <section>
        <h2 className="font-medium mb-2">Sales summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card title="Today" value="$0" />
          <Card title="This week" value="$0" />
          <Card title="This month" value="$0" />
        </div>
      </section>
      <section>
        <h2 className="font-medium mb-2">Inventory alerts</h2>
        <ul className="list-disc ml-5 opacity-80">
          <li>No low-stock items</li>
        </ul>
      </section>
      <section>
        <h2 className="font-medium mb-2">Expenses vs. revenue</h2>
        <div className="h-40 border border-black/[.08] dark:border-white/[.145] rounded grid place-items-center">
          <span className="opacity-70 text-sm">Chart placeholder</span>
        </div>
      </section>
      <section>
        <h2 className="font-medium mb-2">Notifications</h2>
        <ul className="list-disc ml-5 opacity-80">
          <li>No new notifications</li>
        </ul>
      </section>
      <section>
        <h2 className="font-medium mb-2">Quick links</h2>
        <div className="flex flex-wrap gap-3">
          <a className="px-3 py-2 rounded border" href="/pos">Open POS</a>
          <a className="px-3 py-2 rounded border" href="/inventory">Manage Inventory</a>
          <a className="px-3 py-2 rounded border" href="/finance">Finance</a>
          <a className="px-3 py-2 rounded border" href="/customers">Customers</a>
        </div>
      </section>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="rounded border border-black/[.08] dark:border-white/[.145] p-4">
      <div className="text-sm opacity-80">{title}</div>
      <div className="text-xl font-semibold">{value}</div>
    </div>
  );
}


