export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <section>
        <h2 className="font-medium mb-2">Profile</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input placeholder="User name" className="border rounded px-3 py-2 bg-transparent" />
          <input type="email" placeholder="Email" className="border rounded px-3 py-2 bg-transparent" />
        </div>
      </section>
      <section>
        <h2 className="font-medium mb-2">Business</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input placeholder="Business name" className="border rounded px-3 py-2 bg-transparent" />
          <input placeholder="Currency" className="border rounded px-3 py-2 bg-transparent" />
          <input placeholder="Tax %" type="number" step="0.01" className="border rounded px-3 py-2 bg-transparent" />
        </div>
      </section>
      <section>
        <h2 className="font-medium mb-2">Payments</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <label className="flex items-center gap-2"><input type="checkbox" /> Cash</label>
          <label className="flex items-center gap-2"><input type="checkbox" /> Card</label>
          <label className="flex items-center gap-2"><input type="checkbox" /> UPI</label>
        </div>
      </section>
      <section>
        <h2 className="font-medium mb-2">Roles & permissions</h2>
        <div className="border rounded p-4">
          <p className="opacity-80 text-sm">Assign roles to staff and set permissions.</p>
        </div>
      </section>
      <section>
        <h2 className="font-medium mb-2">Notifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <label className="flex items-center gap-2"><input type="checkbox" /> Low-stock alerts</label>
          <label className="flex items-center gap-2"><input type="checkbox" /> Finance summaries</label>
        </div>
      </section>
    </div>
  );
}


