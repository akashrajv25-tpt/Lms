import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';

export default function DashboardPage() {
  const { user, hasRole } = useAuth();

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Welcome back, {user?.name}
          </h1>
          <p className="text-slate-600 mt-1">
            You're logged in as <span className="font-medium">{user?.role}</span>
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="font-medium text-slate-800">Your Account</h3>
            <p className="text-sm text-slate-600 mt-1">{user?.email}</p>
          </div>
          {hasRole('admin') && (
            <Link
              to="/users"
              className="block bg-white rounded-xl border border-slate-200 p-6 hover:border-blue-300 hover:shadow-md transition"
            >
              <h3 className="font-medium text-slate-800">User Management</h3>
              <p className="text-sm text-slate-600 mt-1">Create and manage users</p>
            </Link>
          )}
          <Link
            to="/certificates"
            className="block bg-white rounded-xl border border-slate-200 p-6 hover:border-blue-300 hover:shadow-md transition"
          >
            <h3 className="font-medium text-slate-800">Certificates</h3>
            <p className="text-sm text-slate-600 mt-1">View and download earned certificates</p>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
