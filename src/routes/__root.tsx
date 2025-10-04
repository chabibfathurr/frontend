import * as React from "react";
import { Outlet, createRootRoute, useLocation } from "@tanstack/react-router";
import Header from "@/components/Header";
import { SideBar } from "@/components/sidebar";
import NotFound from "@/components/NotFound";
import { Footer } from "@/components/footer";

export const Route = createRootRoute({
  loader: async () => {
    // console.log("initial"); // fetched before routes
    return {};
  },
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  if (isLoginPage) {
    return (
      <React.Fragment>
        <Outlet />
      </React.Fragment>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="min-h-screen flex flex-col">
        {/* <SideBar /> */}
        <Header />
        <main className="flex-1 flex-col space-y-3 bg-transparent px-4 sm:px-6 lg:px-8">
          {/* <Header /> */}
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
