export default function SuppliersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Suppliers</h1>
      <div className="flex gap-3 flex-wrap items-center">
        <input placeholder="Search suppliers" className="border rounded px-3 py-2 bg-transparent" />
        <button className="px-3 py-2 rounded border">Add supplier</button>
      </div>
      <table className="w-full text-sm border rounded overflow-hidden">
        <thead className="bg-black/[.04] dark:bg-white/[.06]">
          <tr>
            <th className="text-left p-2">Name</th>
            <th className="text-left p-2">Contact</th>
            <th className="text-left p-2">Last PO</th>
            <th className="p-2"></th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t">
            <td className="p-2">—</td>
            <td className="p-2">—</td>
            <td className="p-2">—</td>
            <td className="p-2"><button className="px-2 py-1 rounded border">View</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}


