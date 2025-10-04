import React, { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { Navigate, useLocation } from "@tanstack/react-router";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, loading, setIntendedUrl } = useAuth();
  const location = useLocation();

  // Pages that are allowed without authentication
  const publicPaths = ["/", "/pendaftaran"];

  useEffect(() => {
    // Save the current URL as intended URL only when accessing protected pages
    if (!isAuthenticated && !loading && !publicPaths.includes(location.pathname)) {
      setIntendedUrl(location.pathname);
    }
  }, [isAuthenticated, loading, location.pathname, setIntendedUrl]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!isAuthenticated && !publicPaths.includes(location.pathname)) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

