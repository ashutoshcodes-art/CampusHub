import { useState } from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import {
  Zap,
  Sun,
  Moon,
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight
} from "lucide-react";

import { apiRequest } from "../services/api";


export default function Login() {

  const [show, setShow] =
    useState(false);

  const [dark, setDark] =
    useState(
      localStorage.getItem(
        "ch-theme"
      ) === "dark"
    );

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const nav =
    useNavigate();


  const toggle = () => {

    const newTheme =
      !dark;

    setDark(
      newTheme
    );

    localStorage.setItem(
      "ch-theme",
      newTheme
        ? "dark"
        : "light"
    );

    document.documentElement.setAttribute(
      "data-theme",
      newTheme
        ? "dark"
        : "light"
    );

  };


  const handleLogin =
    async (e) => {

      e.preventDefault();

      setError("");

      const cleanEmail =
        email
          .trim()
          .toLowerCase();


      // REQUIRED FIELD VALIDATION

      if (
        !cleanEmail ||
        !password
      ) {

        setError(
          "Please enter your email and password."
        );

        return;

      }


      // EMAIL VALIDATION

      const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


      if (
        !emailRegex.test(
          cleanEmail
        )
      ) {

        setError(
          "Please enter a valid email address."
        );

        return;

      }


      setLoading(
        true
      );


      try {

        const data =
          await apiRequest(
            "/auth/login",
            {
              method: "POST",

              body:
                JSON.stringify({
                  email:
                    cleanEmail,

                  password
                })
            }
          );


        // STORE JWT TOKEN

        localStorage.setItem(
          "campushub_token",
          data.token
        );


        // STORE LOGGED-IN USER

        localStorage.setItem(
          "campushub_user",
          JSON.stringify(
            data.user
          )
        );


        // REDIRECT BASED ON ROLE

        if (
          data.user.role === "admin"
        ) {

          nav(
            "/admin",
            {
              replace: true
            }
          );

        } else {

          nav(
            "/dashboard",
            {
              replace: true
            }
          );

        }

      } catch (error) {

        console.error(
          "Login failed:",
          error
        );

        setError(
          error.message ||
          "Unable to login. Please try again."
        );

      } finally {

        setLoading(
          false
        );

      }

    };


  return (

    <div className="login-page">


      {/* BACKGROUND BLOBS */}

      <div
        className="blob animate-float-slow"
        style={{
          width: 500,
          height: 500,
          top: -160,
          left: -160
        }}
      />


      <div
        className="blob animate-float-slow"
        style={{
          width: 400,
          height: 400,
          bottom: 0,
          right: -128
        }}
      />


      {/* HEADER */}

      <div className="login-header">


        <Link
          to="/"
          className="navbar-brand"
        >

          <span className="logo-mark">

            <Zap size={16} />

          </span>


          <span
            className="font-display"
            style={{
              fontWeight: 700
            }}
          >

            CampusHub

          </span>

        </Link>


        <button
          type="button"
          className="icon-btn"
          onClick={toggle}
        >

          {dark
            ? (
              <Sun size={16} />
            )
            : (
              <Moon size={16} />
            )}

        </button>

      </div>


      {/* BODY */}

      <div className="login-body">

        <div className="login-grid">


          {/* ILLUSTRATION */}

          <div className="login-illustration animate-float">

            <div className="login-illustration-card">


              <GraduationCap
                size={40}
                style={{
                  color: "#60A5FA",
                  marginBottom: 24
                }}
              />


              <h3>
                Welcome back to campus
              </h3>


              <p className="muted">

                Your issues, notices and events —
                synced the moment you sign in.

              </p>


              <div className="login-emoji-row">

                <div>
                  🔔
                </div>

                <div>
                  📋
                </div>

                <div>
                  🎟️
                </div>

              </div>

            </div>

          </div>


          {/* LOGIN CARD */}

          <div className="card login-card scale-in">


            <h2>
              Log in
            </h2>


            <p className="sub">

              Enter your campus credentials
              to continue

            </p>


            <form
              className="login-fields"
              onSubmit={handleLogin}
            >


              {/* EMAIL */}

              <div className="form-group">

                <label className="form-label">
                  Email
                </label>


                <div className="input-with-icon">

                  <Mail size={16} />


                  <input
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@glbajaj.ac.in"
                    value={email}
                    onChange={e =>
                      setEmail(
                        e.target.value
                      )
                    }
                  />

                </div>

              </div>


              {/* PASSWORD */}

              <div className="form-group">

                <label className="form-label">
                  Password
                </label>


                <div className="input-with-icon">

                  <Lock size={16} />


                  <input
                    type={
                      show
                        ? "text"
                        : "password"
                    }
                    required
                    minLength={6}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={e =>
                      setPassword(
                        e.target.value
                      )
                    }
                  />


                  <button
                    type="button"
                    onClick={() =>
                      setShow(
                        !show
                      )
                    }
                  >

                    {show
                      ? (
                        <EyeOff size={15} />
                      )
                      : (
                        <Eye size={15} />
                      )}

                  </button>

                </div>

              </div>


              {/* ERROR */}

              {error && (

                <div
                  style={{
                    color: "#ef4444",
                    fontSize: "14px",
                    marginTop: "-8px"
                  }}
                >

                  {error}

                </div>

              )}


              {/* LOGIN OPTIONS */}

              <div className="login-row">

                <label>

                  <input
                    type="checkbox"
                    style={{
                      accentColor:
                        "var(--blue)"
                    }}
                  />

                  {" "}

                  Remember me

                </label>


                <span className="forgot">
                  Forgot Password?
                </span>

              </div>


              {/* LOGIN BUTTON */}

              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={loading}
              >

                {loading
                  ? "Logging in..."
                  : "Log in"}

                {!loading && (

                  <ArrowRight
                    size={15}
                  />

                )}

              </button>


              {/* DIVIDER */}

              <div className="divider-row">

                <span className="line" />

                or

                <span className="line" />

              </div>


              {/* GOOGLE */}

              <button
                type="button"
                className="btn btn-outline w-full"
                onClick={() => {

                  alert(
                    "Google Sign-In is not available yet."
                  );

                }}
              >

                <span className="google-dot" />

                Continue with Google

              </button>


              {/* SIGNUP */}

              <p className="login-signup">

                New here?

                {" "}

                <Link to="/signup">
                  Sign up
                </Link>

              </p>

            </form>

          </div>

        </div>

      </div>

    </div>

  );

}