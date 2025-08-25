import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import TicketCard from '../components/TicketCard';

export default function EventPresent() {
  const { id } = useParams();
  const token = localStorage.getItem('token');
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/tickets/${id}?status=scanned`, { headers: { 'Authorization': `Bearer ${token}` }});
      const data = await res.json();
      setTickets(data);
    })();
  }, [id, token]);

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {tickets.length === 0 ? <p>No attendees yet.</p> : tickets.map(t => <TicketCard key={t._id} ticket={t} />)}
    </div>
  );
}
