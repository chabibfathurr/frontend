import React from "react";
import { LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import logo from "@/assets/header-logo.png";

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="w-full mx-auto px-36 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src={logo} alt="Sikompeten" className="h-12" />
          {/* <div>
            <div className="text-lg font-bold text-primary">SIKOMPETEN</div>
            <div className="text-sm text-muted-foreground">Sistem Informasi Uji Kompetensi</div>
          </div> */}
        </div>

        <div className="flex items-center gap-3">
          <Link to="/login">
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <LogIn className="w-4 h-4" />
              Masuk
            </Button>
          </Link>

          <Link to="/pendaftaran">
            <Button size="sm" className="flex items-center gap-2">
              <UserPlus className="w-4 h-4" />
              Daftar
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
