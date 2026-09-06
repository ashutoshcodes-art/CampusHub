import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import AnimationProvider from "./components/AnimationProvider";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Notices from "./pages/Notices";
import LostFound from "./pages/LostFound";
import ReportIssue from "./pages/ReportIssue";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import AdminDashboard from "./pages/AdminDashboard";


// ADMIN ONLY ROUTE

function AdminRoute({ children }) {

  const token =
    localStorage.getItem(
      "campushub_token"
    );

  const storedUser =
    localStorage.getItem(
      "campushub_user"
    );

  let user = null;


  try {

    user = storedUser
      ? JSON.parse(storedUser)
      : null;

  } catch (error) {

    console.error(
      "Invalid stored user:",
      error
    );

  }


  // USER NOT LOGGED IN

  if (!token) {

    return (
      <Navigate
        to="/login"
        replace
      />
    );

  }


  // USER IS NOT ADMIN

  if (user?.role !== "admin") {

    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );

  }


  return children;

}


function App() {

  return (

    <BrowserRouter>

      <AnimationProvider>

        <Routes>


          {/* PUBLIC ROUTES */}

          <Route
            path="/"
            element={<Home />}
          />


          <Route
            path="/login"
            element={<Login />}
          />


          <Route
            path="/signup"
            element={<Signup />}
          />


          {/* PROTECTED ROUTES */}

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />


          <Route
            path="/events"
            element={
              <ProtectedRoute>
                <Events />
              </ProtectedRoute>
            }
          />


          <Route
            path="/notices"
            element={
              <ProtectedRoute>
                <Notices />
              </ProtectedRoute>
            }
          />


          <Route
            path="/lost-found"
            element={
              <ProtectedRoute>
                <LostFound />
              </ProtectedRoute>
            }
          />


          <Route
            path="/report-issue"
            element={
              <ProtectedRoute>
                <ReportIssue />
              </ProtectedRoute>
            }
          />


          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <Notifications />
              </ProtectedRoute>
            }
          />


          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />


          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />


          {/* ADMIN ROUTE */}

          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />


          {/* UNKNOWN ROUTES */}

          <Route
            path="*"
            element={
              <Navigate
                to="/"
                replace
              />
            }
          />

        </Routes>

      </AnimationProvider>

    </BrowserRouter>

  );

}


export default App;