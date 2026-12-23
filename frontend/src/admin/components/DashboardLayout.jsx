import { Outlet, useNavigate, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Package, ShoppingCart, LayoutDashboard, Boxes } from 'lucide-react';

export default function DashboardLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', exact: true },
    { path: '/dashboard/products', icon: Package, label: 'Products' },
    { path: '/dashboard/orders', icon: ShoppingCart, label: 'Orders' },
    { path: '/dashboard/inventory', icon: Boxes, label: 'Inventory' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-[#E8DDD0] p-6 flex flex-col">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-[#2C1810] rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-[#D4AF37] font-serif font-bold text-lg">A</span>
            </div>
            <div>
              <h2 className="font-serif text-xl text-[#2C1810]">Axum Gallery</h2>
              <p className="text-[10px] tracking-widest uppercase text-[#2C1810]/40">Admin Panel</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.exact}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 text-xs tracking-widest uppercase font-bold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#2C1810] text-[#D4AF37]'
                    : 'text-[#2C1810]/50 hover:text-[#2C1810] hover:bg-[#F0EAE0]'
                }`
              }
            >
              <item.icon size={20} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t-2 border-gray-100">
          <div className="bg-[#FAF7F2] border border-[#E8DDD0] p-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#2C1810] rounded-full flex items-center justify-center text-[#D4AF37] font-serif font-bold">
                {admin?.username?.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-semibold text-[#2C1810]">{admin?.username}</p>
                <p className="text-[10px] tracking-widest uppercase text-[#2C1810]/40">{admin?.role}</p>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-red-200 text-red-500 hover:bg-red-50 transition-all text-xs tracking-widest uppercase font-bold"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
