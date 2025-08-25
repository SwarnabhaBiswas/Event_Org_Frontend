import { useState, useEffect } from "react";

export default function AdminListOnly() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchAdmins = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/auth/list", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          const { message } = await res.json();
          throw new Error(message || "Failed to load admins");
        }
        const data = await res.json();
        setAdmins(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAdmins();
  }, [token]);

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow mt-8">
      <h1 className="text-2xl mb-4 font-bold">Admin List</h1>
      {error && <p className="text-red-600 mb-2">{error}</p>}

      {loading ? (
        <p>Loading admins...</p>
      ) : admins.length === 0 ? (
        <p>No admins found.</p>
      ) : (
        <ul className="space-y-2">
          {admins.map((admin) => (
            <li key={admin._id} className="border p-3 rounded">
              {admin.email} ({admin.role})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
