import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  // Fetch events
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/events', {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          const text = await res.text(); // may be HTML error page
          throw new Error(`Failed to fetch events: ${res.status} ${text}`);
        }

        const data = await res.json();
        setEvents(data);
      } catch (err) {
        console.error(err);
        setError('Could not load events. Please try again.');
      } finally {
        setLoading(false);
      }
    })();
  }, [token]);

  // Form state
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');

  // Add event
  const addEvent = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, date, description }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Failed to create event: ${res.status} ${text}`);
      }

      const ev = await res.json();
      setEvents([ev, ...events]);
      setName('');
      setDate('');
      setDescription('');
    } catch (err) {
      console.error(err);
      setError('Could not create event. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">All Events</h1>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
            {error}
          </div>
        )}

        <form
          onSubmit={addEvent}
          className="bg-white p-4 rounded shadow mb-6 grid md:grid-cols-4 gap-2"
        >
          <input
            className="border p-2 rounded"
            placeholder="Event name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            className="border p-2 rounded"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <input
            className="border p-2 rounded"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button className="bg-indigo-600 text-white rounded px-3">
            Add Event
          </button>
        </form>

        {loading ? (
          <p className="text-gray-500">Loading events…</p>
        ) : events.length === 0 ? (
          <p className="text-gray-500">
            No events found. Create one to get started.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <Link
                key={event._id}
                to={`/events/${event._id}/dashboard`}
                className="block rounded-2xl bg-white shadow hover:shadow-lg transition p-6"
              >
                <h2 className="text-xl font-semibold mb-2">{event.name}</h2>
                <p className="text-gray-500 text-sm mb-2">
                  {event.date
                    ? new Date(event.date).toLocaleDateString()
                    : 'No date set'}
                </p>
                <p className="text-gray-700">
                  {event.description || 'No description provided.'}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
