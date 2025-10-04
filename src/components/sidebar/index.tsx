import { useAuth } from "@/context/AuthContext";
import { FC } from "react";
import { SidebarAdmin } from "./SideBarAdmin";

export const SideBar: FC<{}> = () => {
  const renderSideBar = () => {
    return (
      <div>
        <SidebarAdmin />
      </div>
    );
  };

  return <>{renderSideBar()}</>;
};
