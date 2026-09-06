import { useState } from "react";

import {
  Zap,
  Sun,
  Moon,
  GraduationCap,
  User,
  Mail,
  Building2,
  Calendar,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight
} from "lucide-react";

import {
  Link,
  useNavigate
} from "react-router-dom";


export default function Signup() {

  const nav =
    useNavigate();


  const [dark, setDark] =
    useState(
      localStorage.getItem(
        "ch-theme"
      ) === "dark"
    );


  const [showPassword, setShowPassword] =
    useState(false);


  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);


  const [name, setName] =
    useState("");


  const [email, setEmail] =
    useState("");


  const [department, setDepartment] =
    useState("");


  const [year, setYear] =
    useState("");


  const [phone, setPhone] =
    useState("");


  const [password, setPassword] =
    useState("");


  const [
    confirmPassword,
    setConfirmPassword
  ] =
    useState("");


  const [loading, setLoading] =
    useState(false);


  const [error, setError] =
    useState("");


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


  const handleSignup =
    async (e) => {

      e.preventDefault();


      setError("");


      const cleanName =
        name.trim();


      const cleanEmail =
        email
          .trim()
          .toLowerCase();


      const cleanDepartment =
        department.trim();


      // REQUIRED FIELD VALIDATION

      if (
        !cleanName ||
        !cleanEmail ||
        !cleanDepartment ||
        !year ||
        !phone ||
        !password ||
        !confirmPassword
      ) {

        setError(
          "Please fill all required fields."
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


      // YEAR VALIDATION

      if (
        !/^[1-4]$/.test(
          year
        )
      ) {

        setError(
          "Year must be a number between 1 and 4."
        );

        return;

      }


      // PHONE VALIDATION

      if (
        !/^\d{10}$/.test(
          phone
        )
      ) {

        setError(
          "Phone number must contain exactly 10 digits."
        );

        return;

      }


      // PASSWORD VALIDATION

      if (
        password.length < 6
      ) {

        setError(
          "Password must be at least 6 characters."
        );

        return;

      }


      // CONFIRM PASSWORD

      if (
        password !==
        confirmPassword
      ) {

        setError(
          "Passwords do not match."
        );

        return;

      }


      setLoading(
        true
      );


      try {

        const response =
          await fetch(
            "http://localhost:5000/api/auth/signup",
            {

              method:
                "POST",

              headers: {

                "Content-Type":
                  "application/json"

              },

              body:
                JSON.stringify({

                  name:
                    cleanName,

                  email:
                    cleanEmail,

                  department:
                    cleanDepartment,

                  year:
                    Number(year),

                  phone,

                  password

                })

            }
          );


        const data =
          await response.json();


        if (
          !response.ok
        ) {

          throw new Error(
            data.message ||
            "Signup failed"
          );

        }


        // CHECK TOKEN

        if (
          !data.token
        ) {

          throw new Error(
            "Signup succeeded but no authentication token was received."
          );

        }


        // SAVE JWT TOKEN

        localStorage.setItem(
          "campushub_token",
          data.token
        );


        // SAVE USER

        localStorage.setItem(
          "campushub_user",
          JSON.stringify(
            data.user
          )
        );


        // REDIRECT AFTER SUCCESSFUL SIGNUP

        nav(
          "/dashboard",
          {
            replace:
              true
          }
        );

      } catch (error) {

        console.error(
          "Signup error:",
          error
        );


        setError(
          error.message ||
          "Unable to create account. Please try again."
        );

      } finally {

        setLoading(
          false
        );

      }

    };


  return (

    <div
      className="login-page"
    >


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

      <div
        className="login-header"
      >

        <Link
          to="/"
          className="navbar-brand"
        >

          <span
            className="logo-mark"
          >

            <Zap
              size={16}
            />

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
              <Sun
                size={16}
              />
            )
            : (
              <Moon
                size={16}
              />
            )}

        </button>

      </div>


      {/* BODY */}

      <div
        className="login-body"
      >

        <div
          className="login-grid"
        >


          {/* ILLUSTRATION */}

          <div
            className="login-illustration animate-float"
          >

            <div
              className="login-illustration-card"
            >

              <GraduationCap
                size={40}
                style={{
                  color:
                    "#60A5FA",

                  marginBottom:
                    24
                }}
              />


              <h3>
                Join your campus
              </h3>


              <p
                className="muted"
              >

                Create your CampusHub account
                and stay connected with
                issues, events, notices
                and campus updates.

              </p>


              <div
                className="login-emoji-row"
              >

                <div>
                  🎓
                </div>

                <div>
                  📋
                </div>

                <div>
                  🔔
                </div>

              </div>

            </div>

          </div>


          {/* SIGNUP CARD */}

          <div
            className="card login-card scale-in"
          >

            <h2>
              Create account
            </h2>


            <p
              className="sub"
            >

              Fill in your details
              to join CampusHub

            </p>


            <form
              className="login-fields"
              onSubmit={
                handleSignup
              }
            >


              {/* NAME */}

              <div
                className="form-group"
              >

                <label
                  className="form-label"
                >
                  Full Name
                </label>


                <div
                  className="input-with-icon"
                >

                  <User
                    size={16}
                  />


                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={name}
                    onChange={
                      e =>
                        setName(
                          e.target.value
                        )
                    }
                  />

                </div>

              </div>


              {/* EMAIL */}

              <div
                className="form-group"
              >

                <label
                  className="form-label"
                >
                  Email
                </label>


                <div
                  className="input-with-icon"
                >

                  <Mail
                    size={16}
                  />


                  <input
                    type="email"
                    required
                    placeholder="you@glbajaj.ac.in"
                    value={email}
                    onChange={
                      e =>
                        setEmail(
                          e.target.value
                        )
                    }
                  />

                </div>

              </div>


              {/* DEPARTMENT */}

              <div
                className="form-group"
              >

                <label
                  className="form-label"
                >
                  Department
                </label>


                <div
                  className="input-with-icon"
                >

                  <Building2
                    size={16}
                  />


                  <input
                    type="text"
                    required
                    placeholder="e.g. CSIT"
                    value={department}
                    onChange={
                      e =>
                        setDepartment(
                          e.target.value
                        )
                    }
                  />

                </div>

              </div>


              {/* YEAR */}

              <div
                className="form-group"
              >

                <label
                  className="form-label"
                >
                  Year
                </label>


                <div
                  className="input-with-icon"
                >

                  <Calendar
                    size={16}
                  />


                  <input
                    type="text"
                    required
                    inputMode="numeric"
                    maxLength={1}
                    placeholder="1 to 4"
                    value={year}
                    onChange={
                      e => {

                        const value =
                          e.target.value
                            .replace(
                              /\D/g,
                              ""
                            )
                            .slice(
                              0,
                              1
                            );


                        if (
                          value === "" ||
                          (
                            Number(value) >= 1 &&
                            Number(value) <= 4
                          )
                        ) {

                          setYear(
                            value
                          );

                        }

                      }
                    }
                  />

                </div>

              </div>


              {/* PHONE */}

              <div
                className="form-group"
              >

                <label
                  className="form-label"
                >
                  Phone Number
                </label>


                <div
                  className="input-with-icon"
                >

                  <Phone
                    size={16}
                  />


                  <input
                    type="tel"
                    required
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="Enter 10 digit number"
                    value={phone}
                    onChange={
                      e => {

                        const value =
                          e.target.value
                            .replace(
                              /\D/g,
                              ""
                            )
                            .slice(
                              0,
                              10
                            );


                        setPhone(
                          value
                        );

                      }
                    }
                  />

                </div>

              </div>


              {/* PASSWORD */}

              <div
                className="form-group"
              >

                <label
                  className="form-label"
                >
                  Password
                </label>


                <div
                  className="input-with-icon"
                >

                  <Lock
                    size={16}
                  />


                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    required
                    minLength={6}
                    placeholder="Minimum 6 characters"
                    value={password}
                    onChange={
                      e =>
                        setPassword(
                          e.target.value
                        )
                    }
                  />


                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                  >

                    {showPassword
                      ? (
                        <EyeOff
                          size={15}
                        />
                      )
                      : (
                        <Eye
                          size={15}
                        />
                      )}

                  </button>

                </div>

              </div>


              {/* CONFIRM PASSWORD */}

              <div
                className="form-group"
              >

                <label
                  className="form-label"
                >
                  Confirm Password
                </label>


                <div
                  className="input-with-icon"
                >

                  <Lock
                    size={16}
                  />


                  <input
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    required
                    minLength={6}
                    placeholder="Re-enter your password"
                    value={
                      confirmPassword
                    }
                    onChange={
                      e =>
                        setConfirmPassword(
                          e.target.value
                        )
                    }
                  />


                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                  >

                    {showConfirmPassword
                      ? (
                        <EyeOff
                          size={15}
                        />
                      )
                      : (
                        <Eye
                          size={15}
                        />
                      )}

                  </button>

                </div>

              </div>


              {/* ERROR */}

              {error && (

                <div
                  style={{
                    color:
                      "#ef4444",

                    fontSize:
                      "14px",

                    marginTop:
                      "-8px"
                  }}
                >

                  {error}

                </div>

              )}


              {/* SUBMIT */}

              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={loading}
              >

                {loading
                  ? "Creating account..."
                  : "Create Account"}


                {!loading && (

                  <ArrowRight
                    size={15}
                  />

                )}

              </button>


              {/* LOGIN LINK */}

              <p
                className="login-signup"
              >

                Already have an account?

                {" "}

                <Link
                  to="/login"
                >

                  Log in

                </Link>

              </p>

            </form>

          </div>

        </div>

      </div>

    </div>

  );

}