import {
  NavLink,
  Link,
  useNavigate
} from "react-router-dom";

import {
  LayoutDashboard,
  AlertTriangle,
  Search,
  Megaphone,
  PartyPopper,
  User,
  Bell,
  Settings,
  Zap,
  ChevronLeft,
  ChevronRight,
  X,
  LogOut
} from "lucide-react";


const navItems = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard
  },
  {
    to: "/report-issue",
    label: "Report Issue",
    icon: AlertTriangle
  },
  {
    to: "/lost-found",
    label: "Lost & Found",
    icon: Search
  },
  {
    to: "/notices",
    label: "Notice Board",
    icon: Megaphone
  },
  {
    to: "/events",
    label: "Events",
    icon: PartyPopper
  },
  {
    to: "/profile",
    label: "Profile",
    icon: User
  },
  {
    to: "/notifications",
    label: "Notifications",
    icon: Bell,
    badge: "3"
  },
  {
    to: "/settings",
    label: "Settings",
    icon: Settings
  }
];


function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen
}) {

  const navigate = useNavigate();


  // LOGOUT

  const handleLogout = () => {

    // Remove JWT token
    localStorage.removeItem(
      "campushub_token"
    );


    // Remove logged-in user
    localStorage.removeItem(
      "campushub_user"
    );


    // Close mobile sidebar
    if (setMobileOpen) {

      setMobileOpen(false);

    }


    // Redirect to login
    navigate(
      "/login",
      {
        replace: true
      }
    );

  };


  return (
    <>


      {/* DESKTOP SIDEBAR */}

      <aside
        className={`sidebar ${
          collapsed
            ? "collapsed"
            : ""
        }`}
      >

        <div className="sidebar-head">

          <Link
            to="/"
            className="sidebar-logo"
          >

            <span className="logo-mark">

              <Zap size={16} />

            </span>


            <span
              className="link-label font-display"
              style={{
                fontWeight: 700
              }}
            >

              CampusHub

            </span>

          </Link>


          <button
            className="sidebar-collapse-btn"
            onClick={() =>
              setCollapsed(!collapsed)
            }
          >

            {collapsed ? (

              <ChevronRight size={18} />

            ) : (

              <ChevronLeft size={18} />

            )}

          </button>

        </div>


        {/* NAVIGATION */}

        <nav className="sidebar-nav scrollbar">

          {navItems.map(item => {

            const Icon =
              item.icon;


            return (

              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `sidebar-link ${
                    isActive
                      ? "active"
                      : ""
                  }`
                }
              >

                <Icon size={18} />


                <span className="link-label">

                  {item.label}

                </span>


                {item.badge && (

                  <span className="badge-count">

                    {item.badge}

                  </span>

                )}

              </NavLink>

            );

          })}

        </nav>


        {/* DESKTOP LOGOUT */}

        <div className="sidebar-foot">

          <button
            type="button"
            className="sidebar-logout"
            onClick={handleLogout}
          >

            <LogOut size={18} />

            <span className="link-label">

              Logout

            </span>

          </button>

        </div>

      </aside>



      {/* MOBILE SIDEBAR */}

      <aside
        className={`sidebar sidebar-mobile ${
          mobileOpen
            ? "open"
            : ""
        }`}
      >

        <div className="sidebar-head">

          <Link
            to="/"
            className="sidebar-logo"
            onClick={() =>
              setMobileOpen(false)
            }
          >

            <span className="logo-mark">

              <Zap size={16} />

            </span>


            <span
              className="link-label font-display"
              style={{
                fontWeight: 700
              }}
            >

              CampusHub

            </span>

          </Link>


          <button
            className="sidebar-close-btn"
            onClick={() =>
              setMobileOpen(false)
            }
          >

            <X size={18} />

          </button>

        </div>



        {/* MOBILE NAVIGATION */}

        <nav className="sidebar-nav scrollbar">

          {navItems.map(item => {

            const Icon =
              item.icon;


            return (

              <NavLink
                key={item.to}
                to={item.to}
                onClick={() =>
                  setMobileOpen(false)
                }
                className={({ isActive }) =>
                  `sidebar-link ${
                    isActive
                      ? "active"
                      : ""
                  }`
                }
              >

                <Icon size={18} />


                <span className="link-label">

                  {item.label}

                </span>


                {item.badge && (

                  <span className="badge-count">

                    {item.badge}

                  </span>

                )}

              </NavLink>

            );

          })}

        </nav>



        {/* MOBILE LOGOUT */}

        <div className="sidebar-foot">

          <button
            type="button"
            className="sidebar-logout"
            onClick={handleLogout}
          >

            <LogOut size={18} />

            <span className="link-label">

              Logout

            </span>

          </button>

        </div>

      </aside>

    </>
  );

}


export default Sidebar;