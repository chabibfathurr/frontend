import React, { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { Navigate, useLocation } from "@tanstack/react-router";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, loading, setIntendedUrl } = useAuth();
  const location = useLocation();

  // Only /sikompeten routes require authentication
  const isProtectedRoute = location.pathname.startsWith("/sikompeten");

  useEffect(() => {
    // Save the current URL as intended URL only when accessing protected pages
    if (!isAuthenticated && !loading && isProtectedRoute) {
      setIntendedUrl(location.pathname);
    }
  }, [isAuthenticated, loading, location.pathname, setIntendedUrl, isProtectedRoute]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    );
  }

  // Only redirect to login if accessing protected route without authentication
  if (!isAuthenticated && isProtectedRoute) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

