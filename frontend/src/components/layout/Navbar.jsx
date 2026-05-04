import { Link } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="text-xl font-bold">Nova Salud POS</div>
        <div className="flex space-x-6">
          <Link to="/" className="hover:text-blue-200">Dashboard</Link>
          <Link to="/inventory" className="hover:text-blue-200">Inventario</Link>
          <Link to="/pos" className="hover:text-blue-200">POS</Link>
          <Link to="/sales" className="hover:text-blue-200">Ventas</Link>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm">{user?.name} ({user?.role})</span>
          <button onClick={onLogout} className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded">Cerrar sesión</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;