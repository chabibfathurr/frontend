import React, { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { Navigate } from "@tanstack/react-router";

interface PublicRouteProps {
  children: React.ReactNode;
}

export const PublicRoute: React.FC<PublicRouteProps> = ({ children }) => {
  const { isAuthenticated, loading, redirectAfterLogin } = useAuth();

  useEffect(() => {
    // If user is authenticated and trying to access login page, redirect them
    if (isAuthenticated && !loading) {
      redirectAfterLogin();
    }
  }, [isAuthenticated, loading, redirectAfterLogin]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

