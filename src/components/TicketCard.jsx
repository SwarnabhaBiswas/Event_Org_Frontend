import React, { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

export default function TicketCard({ ticket, onChanged, onDeleted }) {
  const token = localStorage.getItem('token');
  const qrRef = useRef();

  const updateField = async (patch) => {
    const res = await fetch(`/api/tickets/${ticket._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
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

  const downloadQR = () => {
    if (!qrRef.current) return;
    const canvas = qrRef.current.querySelector('canvas');
    if (!canvas) return;
    const pngUrl = canvas.toDataURL('image/png').replace('image/png', 'image/octet-stream');
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = `${ticket.name}_ticket_qr.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!ticket) return null; // Defensive programming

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
          onChange={(e) => updateField({ status: e.target.value })}
        >
          <option value="paid">Paid</option>
          <option value="unpaid">Unpaid</option>
        </select>
      </div>
      
        <button
          onClick={downloadQR}
          className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
        >
          Download QR
        </button>
    </div>
  );
}
