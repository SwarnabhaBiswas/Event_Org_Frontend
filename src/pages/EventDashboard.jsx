import { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";

export default function EventDashboard() {
  const { id } = useParams();
  const [stats, setStats] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/events/${id}/stats`, { headers: { 'Authorization': `Bearer ${token}` }});
      const data = await res.json();
      setStats(data);
    })();
  }, [id, token]);

  if (!stats) return <div className="p-6">Loading stats…</div>;

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-white shadow rounded-2xl p-6"><p className="text-gray-500">Total Tickets</p><p className="text-2xl font-bold">{stats.totalTickets}</p></div>
      <div className="bg-white shadow rounded-2xl p-6"><p className="text-gray-500">Paid</p><p className="text-2xl font-bold text-green-600">{stats.paid}</p></div>
      <div className="bg-white shadow rounded-2xl p-6"><p className="text-gray-500">Unpaid</p><p className="text-2xl font-bold text-red-600">{stats.unpaid}</p></div>
      <div className="bg-white shadow rounded-2xl p-6"><p className="text-gray-500">Scanned</p><p className="text-2xl font-bold text-blue-600">{stats.scanned}</p></div>
    </div>
  );
}
