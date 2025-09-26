export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Customers</h1>
      <section>
        <div className="flex flex-wrap gap-3 items-center">
          <input placeholder="Search customers" className="border rounded px-3 py-2 bg-transparent" />
          <button className="px-3 py-2 rounded border">Add customer</button>
        </div>
      </section>
      <section>
        <table className="w-full text-sm border rounded overflow-hidden">
          <thead className="bg-black/[.04] dark:bg-white/[.06]">
            <tr>
              <th className="text-left p-2">Name</th>
              <th className="text-left p-2">Contact</th>
              <th className="text-left p-2">Last purchase</th>
              <th className="text-left p-2">Loyalty points</th>
              <th className="p-2"></th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="p-2">—</td>
              <td className="p-2">—</td>
              <td className="p-2">—</td>
              <td className="p-2">0</td>
              <td className="p-2"><button className="px-2 py-1 rounded border">View</button></td>
            </tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2 className="font-medium mb-2">Segments</h2>
        <div className="flex gap-3 flex-wrap">
          <span className="px-3 py-1 rounded border">Frequent</span>
          <span className="px-3 py-1 rounded border">New</span>
          <span className="px-3 py-1 rounded border">Inactive</span>
        </div>
      </section>
    </div>
  );
}


