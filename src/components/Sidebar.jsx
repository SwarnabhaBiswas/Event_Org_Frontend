import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const { pathname } = useLocation();
  const role = localStorage.getItem('role'); // role saved after login

  const Item = ({ to, children }) => (
    <Link to={to} className={`block px-4 py-2 rounded hover:bg-white/40 ${pathname === to ? 'bg-white' : ''}`}>
      {children}
    </Link>
  );

  return (
    <aside className="w-56 bg-white/60 backdrop-blur border-r p-4 hidden md:block">
      <h2 className="text-lg font-semibold mb-4">Navigation</h2>
      <nav className="space-y-2">
        <Item to="/">Home</Item>
        <Item to="/scanner">QR Scanner</Item>
        {role === 'master' && <Item to="/signup">Create Admin</Item>}
        {role === 'master' && <Item to="/admins">Admin List</Item>}
      </nav>
    </aside>
  );
}
  // import { Link, useLocation } from 'react-router-dom';
  
  // export default function Sidebar() {
  //   const { pathname } = useLocation();
  //   const role = localStorage.getItem('role'); 
  
  //   const Item = ({ to, children }) => (
  //     <Link to={to} className={`block px-4 py-2 rounded hover:bg-white/40 ${pathname === to ? 'bg-white' : ''}`}>
  //       {children}
  //     </Link>
  //   );
  
  //   return (
  //     <aside className="w-56 bg-white/60 backdrop-blur border-r p-4 hidden md:block">
  //       <h2 className="text-lg font-semibold mb-4">Navigation</h2>
  //       <nav className="space-y-2">
  //         <Item to="/">Home</Item>
  //         <Item to="/scanner">QR Scanner</Item>
  //         <Item to="/signup">Create Admin</Item>
  //         {role === 'master' && <Item to="/signup">Create Admin</Item>}
  //         {role === 'master' && <Item to="/admins">Admin List</Item>}
  //       </nav>
  //     </aside>
  //   );
  // }