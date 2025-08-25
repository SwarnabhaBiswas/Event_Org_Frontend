export default function TicketCard({ ticket, onChanged, onDeleted }) {
  const token = localStorage.getItem('token');

  const updateField = async (patch) => {
    const res = await fetch(`/api/tickets/${ticket._id}`, {
      method: 'PUT',
      headers: { 'Content-Type':'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(patch)
    });
    const data = await res.json();
    if (res.ok && onChanged) onChanged(data);
  };

  const handleDelete = async () => {
    if (!confirm('Delete this ticket?')) return;
    const res = await fetch(`/api/tickets/${ticket._id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.ok && onDeleted) onDeleted(ticket._id);
  };

  return (
    <div className="bg-white rounded shadow p-4 space-y-2">
      <div className="flex justify-between">
        <h3 className="font-semibold">{ticket.name}</h3>
        <button onClick={handleDelete} className="text-red-600 text-sm">Delete</button>
      </div>
      <p className="text-sm text-gray-600">{ticket.email} · {ticket.phone}</p>
      <p className="text-sm">Type: {ticket.ticketType} · Amount: ₹{ticket.amount}</p>
      <div className="flex items-center gap-2">
        <label className="text-sm">Status:</label>
        <select
          className="border rounded p-1 text-sm"
          value={ticket.status}
          onChange={(e)=>updateField({ status: e.target.value })}
        >
          <option value="paid">Paid</option>
          <option value="unpaid">Unpaid</option>
        </select>
      </div>
      <a className="text-indigo-600 text-sm underline" href={`/qr/${ticket._id}`}>View QR</a>
    </div>
  );
}
