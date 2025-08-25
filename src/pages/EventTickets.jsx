import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import TicketCard from '../components/TicketCard';

export default function EventTickets() {
  const { id } = useParams();
  const token = localStorage.getItem('token');
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [sort, setSort] = useState('');

  const fetchTickets = async () => {
    const params = new URLSearchParams();
    if (filter) params.set('status', filter);
    if (search) params.set('q', search);
    if (sort) params.set('sort', sort);
    const res = await fetch(`/api/tickets/${id}?${params.toString()}`, { headers: { 'Authorization': `Bearer ${token}` }});
    const data = await res.json();
    setTickets(data);
  };

  useEffect(() => { fetchTickets(); }, [id]); // initial

  useEffect(() => {
    const timeout = setTimeout(fetchTickets, 300);
    return () => clearTimeout(timeout);
  }, [search, filter, sort]);

  const handleChanged = (updated) => {
    setTickets(prev => prev.map(t => t._id === updated._id ? updated : t));
  };
  const handleDeleted = (deletedId) => {
    setTickets(prev => prev.filter(t => t._id !== deletedId));
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        <input type="text" placeholder="Search name/email/phone" className="border p-2 rounded" value={search} onChange={e=>setSearch(e.target.value)} />
        <select className="border p-2 rounded" value={filter} onChange={e=>setFilter(e.target.value)}>
          <option value="">All</option>
          <option value="paid">Paid</option>
          <option value="unpaid">Unpaid</option>
        </select>
        <select className="border p-2 rounded" value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="">Sort By</option>
          <option value="name">Name</option>
          <option value="amount">Amount</option>
        </select>
        <Link to={`/events/${id}/add-ticket`} className="ml-auto bg-green-600 text-white p-2 rounded hover:bg-green-700">Add Ticket</Link>
      </div>
      <div 
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" 
        style={{ maxHeight: '600px', overflowY: 'scroll' }} // scrollable container with fixed height
      >
        {tickets.map(t => <TicketCard key={t._id} ticket={t} onChanged={handleChanged} onDeleted={handleDeleted} />)}
      </div>
    </div>
  );
}
