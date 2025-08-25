import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function AddTicket() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const [form, setForm] = useState({ name:'', email:'', phone:'', ticketType:'Standard', amount:0, status:'unpaid' });
  const [error, setError] = useState('');

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type':'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({...form, eventId: id})
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to add ticket');
      navigate(`/events/${id}/tickets`);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="bg-white p-6 rounded shadow w-full max-w-md" onSubmit={handleSubmit}>
      <h1 className="text-2xl font-bold mb-4">Add Ticket</h1>
      {error && <p className="text-red-600 mb-2">{error}</p>}
      <input className="border p-2 mb-2 w-full rounded" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input className="border p-2 mb-2 w-full rounded" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <input className="border p-2 mb-2 w-full rounded" name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
      <input className="border p-2 mb-2 w-full rounded" name="ticketType" placeholder="Ticket Type" value={form.ticketType} onChange={handleChange} />
      <input className="border p-2 mb-2 w-full rounded" name="amount" type="number" placeholder="Amount" value={form.amount} onChange={handleChange} />
      <select className="border p-2 mb-4 w-full rounded" name="status" value={form.status} onChange={handleChange}>
        <option value="paid">Paid</option>
        <option value="unpaid">Unpaid</option>
      </select>
      <button className="bg-blue-600 text-white p-2 rounded w-full hover:bg-blue-700">Add Ticket</button>
    </form>
  );
}
