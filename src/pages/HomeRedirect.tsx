import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const HomeRedirect: React.FC = () => {
  const { isAuthenticated, user, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      navigate('/login', { replace: true });
      return;
    }

    // Redirect to appropriate dashboard based on role
    if (user?.role === 'admin') {
      navigate('/admin', { replace: true });
      return;
    }

    // For vendors, redirect to their dashboard
    if (user?.role === 'vendor' && user.slug) {
      navigate(`/vendor/${user.slug}/dashboard`, { replace: true });
      return;
    }

    // Fallback to login if no slug
    navigate('/login', { replace: true });
  }, [isAuthenticated, user, isLoading, navigate]);

  // Always show loading while deciding where to redirect
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
        <p className="mt-4 text-slate-600">Loading...</p>
      </div>
    </div>
  );
};
