import { Link, Outlet, useNavigate } from 'react-router-dom';
import { LogOut, FileText, CreditCard, Camera, DoorOpen } from 'lucide-react';
import useAuthStore from '../stores/authStore';

const Layout = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { path: '/logs', icon: FileText, label: 'Logs' },
    { path: '/cards', icon: CreditCard, label: 'Cards' },
    { path: '/face-config', icon: Camera, label: 'Face Config' },
    { path: '/control', icon: DoorOpen, label: 'Control' },
  ];

  return (
    <div className="drawer lg:drawer-open">
      <input id="drawer" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col">
        {/* Header */}
        <div className="navbar bg-base-300 h-20 px-6">
          <div className="flex-none lg:hidden">
            <label htmlFor="drawer" className="btn btn-square btn-ghost">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-5 h-5 stroke-current">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </label>
          </div>
          <div className="flex-1">
            <span className="text-2xl font-bold">IoT Smart Lock</span>
          </div>
          <div className="flex-none flex items-center gap-6">
            <span className="text-base">{user?.email}</span>
            <button onClick={handleLogout} className="btn btn-ghost btn-md gap-2">
              <LogOut size={20} />
              <span className="hidden lg:inline">Logout</span>
            </button>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="p-8 min-h-screen">
          <Outlet />
        </div>
      </div>
      
      {/* Sidebar */}
      <div className="drawer-side z-10">
        <label htmlFor="drawer" className="drawer-overlay"></label>
        <ul className="menu p-6 w-80 min-h-full bg-base-200 text-base-content">
          <div className="mb-6 px-4">
            <span className="text-2xl font-bold">Menu</span>
          </div>
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link to={item.path} className="flex items-center gap-3 text-lg py-4 px-4 hover:bg-base-300 rounded-lg">
                <item.icon size={24} />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Layout;
