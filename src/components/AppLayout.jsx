import { useState } from "react";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

function AppLayout({
  title,
  subtitle,
  children
}) {

  const [collapsed, setCollapsed] = useState(
    localStorage.getItem(
      "ch-sidebar-collapsed"
    ) === "1"
  );

  const [mobileOpen, setMobileOpen] =
    useState(false);


  const handleCollapse = (value) => {

    setCollapsed(value);

    localStorage.setItem(
      "ch-sidebar-collapsed",
      value ? "1" : "0"
    );

  };


  const handleMenuClick = () => {

    // Desktop
    if (window.innerWidth >= 1024) {

      handleCollapse(!collapsed);

      return;

    }


    // Mobile
    setMobileOpen(true);

  };


  return (

    <div className="app-shell">

      <Sidebar
        collapsed={collapsed}
        setCollapsed={handleCollapse}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />


      <div
        className={`sidebar-overlay ${
          mobileOpen ? "open" : ""
        }`}
        onClick={() =>
          setMobileOpen(false)
        }
      />


      <main
        className={`app-main ${
          collapsed ? "collapsed" : ""
        }`}
      >

        <Topbar
          title={title}
          subtitle={subtitle}
          onMenuClick={handleMenuClick}
        />


        <div className="app-content page-enter">

          {children}

        </div>

      </main>

    </div>

  );

}

export default AppLayout;