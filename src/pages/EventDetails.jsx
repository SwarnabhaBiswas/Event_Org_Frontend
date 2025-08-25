import { useState, useEffect } from "react";
import { NavLink, Outlet, useParams } from "react-router-dom";

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/events/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setEvent(data);
    })();
  }, [id, token]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-2">{event?.name || "Event"}</h1>
        <p className="text-gray-600 mb-6">{event?.description}</p>

        <nav className="flex gap-6 border-b pb-2 mb-4">
          <NavLink
            to="dashboard"
            className={({ isActive }) =>
              isActive ? "font-semibold text-black" : "text-gray-500"
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="tickets"
            className={({ isActive }) =>
              isActive ? "font-semibold text-black" : "text-gray-500"
            }
          >
            Tickets
          </NavLink>
          <NavLink
            to="present"
            className={({ isActive }) =>
              isActive ? "font-semibold text-black" : "text-gray-500"
            }
          >
            Present
          </NavLink>
        </nav>

        <Outlet />
      </div>
    </div>
  );
}
