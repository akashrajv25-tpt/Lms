import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const { user, logout, hasRole } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <Link to="/dashboard" className="text-xl font-bold text-slate-800">
                LMS Portal
              </Link>
              <nav className="hidden sm:flex gap-6">
                <Link to="/dashboard" className="text-slate-600 hover:text-slate-800 font-medium">
                  Dashboard
                </Link>
                {hasRole('admin') && (
                  <Link to="/users" className="text-slate-600 hover:text-slate-800 font-medium">
                    User Management
                  </Link>
                )}
                <Link to="/certificates" className="text-slate-600 hover:text-slate-800 font-medium">
                  Certificates
                </Link>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-600">{user?.name}</span>
              <span className="px-2 py-1 rounded text-xs font-medium bg-slate-200 text-slate-700">
                {user?.role}
              </span>
              <button
                onClick={handleLogout}
                className="text-sm text-slate-600 hover:text-slate-800 font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
