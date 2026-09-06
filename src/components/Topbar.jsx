import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Menu,
  Search,
  Moon,
  Sun,
  LayoutDashboard,
  Calendar,
  Megaphone,
  SearchCheck,
  AlertTriangle,
  Bell,
  User,
  Settings,
  Shield
} from "lucide-react";

function Topbar({
  title,
  subtitle,
  onMenuClick
}) {

  const navigate = useNavigate();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // THEME STATE
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("ch-theme") === "dark";
  });


  // Apply saved theme when component loads
  useEffect(() => {

    const savedTheme =
      localStorage.getItem("ch-theme") || "light";

    document.documentElement.setAttribute(
      "data-theme",
      savedTheme
    );

    setDarkMode(
      savedTheme === "dark"
    );

  }, []);


  const searchItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard
    },
    {
      name: "Events",
      path: "/events",
      icon: Calendar
    },
    {
      name: "Notice Board",
      path: "/notices",
      icon: Megaphone
    },
    {
      name: "Lost & Found",
      path: "/lost-found",
      icon: SearchCheck
    },
    {
      name: "Report Issue",
      path: "/report-issue",
      icon: AlertTriangle
    },
    {
      name: "Notifications",
      path: "/notifications",
      icon: Bell
    },
    {
      name: "Profile",
      path: "/profile",
      icon: User
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings
    },
    {
      name: "Admin Dashboard",
      path: "/admin",
      icon: Shield
    }
  ];


  const filteredItems = searchItems.filter(item =>
    item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );


  // CTRL + K and ESC
  useEffect(() => {

    const handleKeyDown = (event) => {

      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {

        event.preventDefault();
        setSearchOpen(true);

      }

      if (event.key === "Escape") {

        setSearchOpen(false);
        setSearchQuery("");

      }

    };


    window.addEventListener(
      "keydown",
      handleKeyDown
    );


    return () => {

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

    };

  }, []);


  // THEME TOGGLE
  const toggleTheme = () => {

    const newTheme =
      darkMode ? "light" : "dark";

    document.documentElement.setAttribute(
      "data-theme",
      newTheme
    );

    localStorage.setItem(
      "ch-theme",
      newTheme
    );

    // Update React state immediately
    setDarkMode(
      newTheme === "dark"
    );

  };


  const openPage = (path) => {

    setSearchOpen(false);
    setSearchQuery("");

    window.location.href = path;

  };


  return (

    <>

      <header className="topbar">

        <div className="flex items-center gap-3">

          <button
            className="topbar-menu-btn icon-btn"
            onClick={onMenuClick}
          >
            <Menu size={18} />
          </button>


          <div>

            <h1 className="topbar-title">
              {title}
            </h1>


            {subtitle && (
              <p className="topbar-subtitle">
                {subtitle}
              </p>
            )}

          </div>

        </div>


        <div className="flex items-center gap-3">

          <button
            className="topbar-search"
            onClick={() => setSearchOpen(true)}
          >
            <Search size={15} />
            <span>Search...</span>
            <kbd>Ctrl K</kbd>
          </button>


          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {darkMode ? (
              <Sun size={18} />
            ) : (
              <Moon size={18} />
            )}
          </button>


          <button
            className="avatar-chip"
            onClick={() => navigate("/profile")}
            aria-label="Open profile"
            style={{
              border: "none",
              cursor: "pointer"
            }}
          >
            AS
          </button>

        </div>

      </header>


      {searchOpen && (

        <div
          className="command-overlay"
          onClick={() => {
            setSearchOpen(false);
            setSearchQuery("");
          }}
        >

          <div
            className="command-box"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="command-search-row">

              <Search size={18} />

              <input
                autoFocus
                value={searchQuery}
                placeholder="Search pages..."
                onChange={(event) =>
                  setSearchQuery(
                    event.target.value
                  )
                }
              />

              <kbd>ESC</kbd>

            </div>


            <div className="command-results">

              {filteredItems.length > 0 ? (

                filteredItems.map((item) => {

                  const Icon = item.icon;

                  return (

                    <button
                      key={item.path}
                      className="command-result"
                      onClick={() =>
                        openPage(item.path)
                      }
                    >

                      <Icon size={17} />

                      <span>
                        {item.name}
                      </span>

                    </button>

                  );

                })

              ) : (

                <div className="command-empty">
                  No results found
                </div>

              )}

            </div>

          </div>

        </div>

      )}

    </>

  );

}

export default Topbar;