import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar.jsx'

export default function App() {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const loggedIn = !!localStorage.getItem('token');

  const logout = () => {
    localStorage.removeItem('token');
    nav('/login');
  };

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 p-6">
        <header className="flex items-center justify-between mb-6">
          <Link to="/" className="text-2xl font-bold">Event Tickets</Link>
          <div className="flex items-center gap-3">
            <Link to="/scanner" className="px-3 py-1 rounded bg-indigo-600 text-white">QR Scanner</Link>
            {loggedIn ? (
              <button onClick={logout} className="px-3 py-1 rounded bg-gray-200">Logout</button>
            ) : (
              <Link to="/login" className="px-3 py-1 rounded bg-gray-200">Login</Link>
            )}
          </div>
        </header>
        <Outlet />
      </div>
    </div>
  )
}
