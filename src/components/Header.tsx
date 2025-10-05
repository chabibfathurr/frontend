import React, { useEffect, useState } from "react";
import { LogIn, UserPlus, ArrowUpCircle, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import logo from "@/assets/header-logo.png";
import { useAuth } from "@/context/AuthContext";

const Header: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const [isSticky, setIsSticky] = useState(false);
  const [showGoTop, setShowGoTop] = useState(false);

  // Check if current page starts with sikompeten
  const isOnSikompetenPage = location.pathname.startsWith("/sikompeten");

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY || window.pageYOffset;
          setIsSticky(y > 50);
          setShowGoTop(y > 300);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    window.location.href = "/";
  };

  const handleGoToSikompeten = () => {
    window.location.href = "/sikompeten";
  };

  return (
    <>
      <header
        className={`bg-white shadow-sm border-b border-gray-200 ${isSticky ? "fixed top-0 left-0 right-0 z-50" : "relative"}`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/">
              <img src={logo} alt="Sikompeten" className="h-12" />
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                {isOnSikompetenPage ? (
                  /* Show Logout button when on sikompeten pages */
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2"
                    onClick={handleLogout}
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </Button>
                ) : (
                  /* Show user name button when NOT on sikompeten pages */
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2"
                    onClick={handleGoToSikompeten}
                  >
                    <User className="w-4 h-4" />
                    {user?.nama || "User"}
                  </Button>
                )}
              </>
            ) : (
              <>
                {/* Show Login button when not logged in */}
                <Link to="/login">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <LogIn className="w-4 h-4" />
                    Masuk
                  </Button>
                </Link>

                {/* Show Register button when not logged in */}
                <Link to="/pendaftaran">
                  <Button size="sm" className="flex items-center gap-2">
                    <UserPlus className="w-4 h-4" />
                    Daftar
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Spacer to prevent content jump when header becomes fixed */}
      {isSticky && <div style={{ height: 68 }} />}

      {/* Go to top button */}
      <button
        aria-label="Go to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed right-6 bottom-6 z-50 p-2 shadow-lg bg-white border transition-opacity duration-200 ${showGoTop ? "opacity-100 scale-100" : "opacity-0 scale-75 pointer-events-none"}`}
      >
        <ArrowUpCircle className="w-8 h-8 text-primary" />
      </button>
    </>
  );
};

export default Header;
