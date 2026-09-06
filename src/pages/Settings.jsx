import {
  useState
} from "react";

import {
  User,
  Palette,
  BellRing,
  Globe,
  Shield,
  Settings as SettingsIcon,
  Trash2,
  Save
} from "lucide-react";

import AppLayout from "../components/AppLayout";

import {
  getCurrentUser
} from "../services/api";


const tabs = [
  ["profile", "Profile", User],
  ["theme", "Theme", Palette],
  ["notif", "Notifications", BellRing],
  ["lang", "Language", Globe],
  ["privacy", "Privacy", Shield],
  ["account", "Account", SettingsIcon]
];


export default function Settings() {

  const currentUser =
    getCurrentUser();


  const [tab, setTab] =
    useState("profile");


  const [prefs, setPrefs] =
    useState({
      email: true,
      push: true,
      event: false,
      privacy: true
    });


  const [theme, setTheme] =
    useState(
      localStorage.getItem(
        "ch-theme"
      ) || "light"
    );


  const [name, setName] =
    useState(
      currentUser?.name || ""
    );


  const [department, setDepartment] =
    useState(
      currentUser?.department || ""
    );


  const [year, setYear] =
    useState(
      currentUser?.year?.toString() || ""
    );


  const [phone, setPhone] =
    useState(
      currentUser?.phone || ""
    );


  const [profileMessage, setProfileMessage] =
    useState("");


  const setT = (selectedTheme) => {

    setTheme(
      selectedTheme
    );


    localStorage.setItem(
      "ch-theme",
      selectedTheme
    );


    document.documentElement.setAttribute(
      "data-theme",
      selectedTheme
    );

  };


  const saveProfile = () => {

    setProfileMessage(
      ""
    );


    const cleanName =
      name.trim();


    const cleanDepartment =
      department.trim();


    const cleanYear =
      year.trim();


    const cleanPhone =
      phone.trim();


    // ALL DETAILS REQUIRED

    if (
      !cleanName ||
      !cleanDepartment ||
      !cleanYear ||
      !cleanPhone
    ) {

      setProfileMessage(
        "Please fill all profile details."
      );

      return;

    }


    // YEAR MUST BE BETWEEN 1 AND 4

    if (
      !/^[1-4]$/.test(
        cleanYear
      )
    ) {

      setProfileMessage(
        "Year must be a number between 1 and 4."
      );

      return;

    }


    // PHONE MUST CONTAIN EXACTLY 10 DIGITS

    if (
      !/^\d{10}$/.test(
        cleanPhone
      )
    ) {

      setProfileMessage(
        "Phone number must contain exactly 10 digits."
      );

      return;

    }


    // GET LATEST USER DATA

    const latestUser =
      getCurrentUser() || {};


    const updatedUser = {

      ...latestUser,

      name:
        cleanName,

      department:
        cleanDepartment,

      year:
        Number(
          cleanYear
        ),

      phone:
        cleanPhone

    };


    // SAVE UPDATED USER LOCALLY

    localStorage.setItem(
      "campushub_user",
      JSON.stringify(
        updatedUser
      )
    );


    // UPDATE LOCAL STATE

    setName(
      cleanName
    );


    setDepartment(
      cleanDepartment
    );


    setYear(
      cleanYear
    );


    setPhone(
      cleanPhone
    );


    setProfileMessage(
      "Profile updated successfully."
    );


    setTimeout(() => {

      setProfileMessage(
        ""
      );

    }, 2500);

  };


  return (

    <AppLayout
      title="Settings"
      subtitle="Manage your account and preferences"
    >

      <div
        className="grid lg-grid-4"
        style={{
          gap: 24
        }}
      >


        {/* SETTINGS SIDEBAR */}

        <div
          className="settings-tabs"
        >

          {tabs.map(
            (
              [
                key,
                label,
                Icon
              ]
            ) => (

              <button
                type="button"
                key={key}
                className={`settings-tab ${
                  tab === key
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setTab(key)
                }
              >

                <Icon size={16} />

                {label}

              </button>

            )
          )}

        </div>


        {/* SETTINGS CONTENT */}

        <div
          className="card card-pad lg-col-span-3 fade-in"
        >


          {/* PROFILE */}

          {tab === "profile" && (

            <div
              style={{
                maxWidth: 420,
                display: "flex",
                flexDirection: "column",
                gap: 16
              }}
            >

              <h3
                style={{
                  fontWeight: 700
                }}
              >
                Profile Settings
              </h3>


              {/* NAME */}

              <div className="form-group">

                <label className="form-label">
                  Full Name
                </label>

                <input
                  type="text"
                  className="form-input"
                  value={name}
                  required
                  placeholder="Enter your full name"
                  onChange={e =>
                    setName(
                      e.target.value
                    )
                  }
                />

              </div>


              {/* DEPARTMENT */}

              <div className="form-group">

                <label className="form-label">
                  Department
                </label>

                <input
                  type="text"
                  className="form-input"
                  value={department}
                  required
                  placeholder="Enter your department"
                  onChange={e =>
                    setDepartment(
                      e.target.value
                    )
                  }
                />

              </div>


              {/* YEAR */}

              <div className="form-group">

                <label className="form-label">
                  Year
                </label>

                <input
                  type="text"
                  className="form-input"
                  value={year}
                  required
                  inputMode="numeric"
                  maxLength={1}
                  placeholder="Enter year (1-4)"
                  onChange={e => {

                    const value =
                      e.target.value.replace(
                        /\D/g,
                        ""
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

                  }}
                />

              </div>


              {/* PHONE */}

              <div className="form-group">

                <label className="form-label">
                  Phone Number
                </label>

                <input
                  type="tel"
                  className="form-input"
                  value={phone}
                  required
                  maxLength={10}
                  inputMode="numeric"
                  placeholder="Enter 10 digit phone number"
                  onChange={e => {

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

                  }}
                />

              </div>


              {/* PROFILE MESSAGE */}

              {profileMessage && (

                <p
                  style={{
                    fontSize: 13,

                    color:
                      profileMessage.includes(
                        "successfully"
                      )
                        ? "var(--emerald)"
                        : "#dc2626"
                  }}
                >

                  {profileMessage}

                </p>

              )}


              {/* SAVE */}

              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{
                  alignSelf:
                    "flex-start"
                }}
                onClick={
                  saveProfile
                }
              >

                <Save size={15} />

                Save Changes

              </button>

            </div>

          )}


          {/* THEME */}

          {tab === "theme" && (

            <div>

              <h3
                style={{
                  fontWeight: 700,
                  marginBottom: 16
                }}
              >
                Appearance
              </h3>


              <div
                className="flex"
                style={{
                  gap: 16
                }}
              >

                {[
                  "light",
                  "dark"
                ].map(
                  selectedTheme => (

                    <button
                      type="button"
                      key={selectedTheme}
                      className={`theme-option ${
                        theme === selectedTheme
                          ? "selected"
                          : ""
                      }`}
                      onClick={() =>
                        setT(
                          selectedTheme
                        )
                      }
                    >

                      <div
                        className={`theme-preview ${
                          selectedTheme
                        }`}
                      />


                      <p
                        style={{
                          fontSize: 14,
                          fontWeight: 600
                        }}
                      >

                        {selectedTheme
                          .charAt(0)
                          .toUpperCase() +
                          selectedTheme.slice(1)}

                      </p>

                    </button>

                  )
                )}

              </div>

            </div>

          )}


          {/* NOTIFICATIONS */}

          {tab === "notif" && (

            <Pref
              prefs={prefs}
              setPrefs={setPrefs}
            />

          )}


          {/* LANGUAGE */}

          {tab === "lang" && (

            <div
              style={{
                maxWidth: 420
              }}
            >

              <h3
                style={{
                  fontWeight: 700,
                  marginBottom: 16
                }}
              >
                Language
              </h3>


              <select
                className="form-select"
              >

                <option>
                  English
                </option>

                <option>
                  Hindi
                </option>

              </select>

            </div>

          )}


          {/* PRIVACY */}

          {tab === "privacy" && (

            <div>

              <h3
                style={{
                  fontWeight: 700,
                  marginBottom: 16
                }}
              >
                Privacy
              </h3>


              <Toggle
                label="Show profile to other students"
                value={prefs.privacy}
                onClick={() =>
                  setPrefs({

                    ...prefs,

                    privacy:
                      !prefs.privacy

                  })
                }
              />

            </div>

          )}


          {/* ACCOUNT */}

          {tab === "account" && (

            <div>

              <h3
                style={{
                  fontWeight: 700,
                  marginBottom: 16
                }}
              >
                Account
              </h3>


              <button
                type="button"
                className="btn btn-danger btn-sm"
              >

                <Trash2 size={15} />

                Delete Account

              </button>

            </div>

          )}

        </div>

      </div>

    </AppLayout>

  );

}


function Toggle({
  label,
  value,
  onClick
}) {

  return (

    <div
      className="pref-row"
    >

      <span
        style={{
          fontSize: 14,
          fontWeight: 500
        }}
      >

        {label}

      </span>


      <button
        type="button"
        className={`toggle-switch ${
          value
            ? "on"
            : ""
        }`}
        onClick={onClick}
      >

        <div
          className="knob"
        />

      </button>

    </div>

  );

}


function Pref({
  prefs,
  setPrefs
}) {

  const rows = [

    [
      "email",
      "Email notifications"
    ],

    [
      "push",
      "Push notifications"
    ],

    [
      "event",
      "Event reminders"
    ]

  ];


  return (

    <div>

      <h3
        style={{
          fontWeight: 700,
          marginBottom: 16
        }}
      >
        Notification Preferences
      </h3>


      {rows.map(
        (
          [
            key,
            label
          ]
        ) => (

          <Toggle
            key={key}
            label={label}
            value={prefs[key]}
            onClick={() =>
              setPrefs({

                ...prefs,

                [key]:
                  !prefs[key]

              })
            }
          />

        )
      )}

    </div>

  );

}