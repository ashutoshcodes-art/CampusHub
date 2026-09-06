import {
  Building2,
  GraduationCap,
  Mail,
  Phone,
  Edit3,
  Award,
  Star,
  Zap,
  Save,
  X
} from "lucide-react";

import {
  useState
} from "react";

import AppLayout from "../components/AppLayout";

import {
  getCurrentUser
} from "../services/api";


export default function Profile() {

  const currentUser =
    getCurrentUser();


  const [editing, setEditing] =
    useState(false);


  const [user, setUser] =
    useState(
      currentUser || {}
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
      currentUser?.year || ""
    );


  const [phone, setPhone] =
    useState(
      currentUser?.phone || ""
    );


  const bars = [
    4,
    7,
    2,
    9,
    5,
    8,
    3,
    6,
    10,
    4,
    7,
    6
  ];


  const initials =
    user.name
      ? user.name
          .split(" ")
          .map(
            part =>
              part[0]
          )
          .join("")
          .slice(0, 2)
          .toUpperCase()
      : "U";


  const saveProfile = () => {

    // ALL DETAILS REQUIRED

    if (
      !name.trim() ||
      !department.trim() ||
      !year.trim() ||
      !phone.trim()
    ) {

      alert(
        "Please fill all profile details."
      );

      return;

    }


    // YEAR MUST BE A NUMBER FROM 1 TO 4

    if (
      !/^[1-4]$/.test(year)
    ) {

      alert(
        "Please enter a valid year between 1 and 4."
      );

      return;

    }


    // PHONE MUST BE EXACTLY 10 DIGITS

    if (
      !/^\d{10}$/.test(phone)
    ) {

      alert(
        "Phone number must contain exactly 10 digits."
      );

      return;

    }


    const updatedUser = {

      ...user,

      name:
        name.trim(),

      department:
        department.trim(),

      year,

      phone

    };


    setUser(
      updatedUser
    );


    localStorage.setItem(
      "campushub_user",
      JSON.stringify(
        updatedUser
      )
    );


    setEditing(
      false
    );

  };


  const cancelEditing = () => {

    setName(
      user.name || ""
    );


    setDepartment(
      user.department || ""
    );


    setYear(
      user.year || ""
    );


    setPhone(
      user.phone || ""
    );


    setEditing(
      false
    );

  };


  return (

    <AppLayout
      title="My Profile"
      subtitle="Your identity across CampusHub"
    >

      <div
        className="grid lg-grid-3"
        style={{
          gap: 24
        }}
      >


        {/* PROFILE CARD */}

        <div
          className="card card-pad text-center"
        >

          <div
            className="profile-avatar"
          >

            {initials}

          </div>


          {!editing ? (

            <>

              <h2
                style={{
                  fontWeight: 700,
                  fontSize: 20,
                  marginTop: 16
                }}
              >

                {user.name ||
                  "CampusHub User"}

              </h2>


              <p
                className="muted"
                style={{
                  fontSize: 14
                }}
              >

                Year {user.year ||
                  "not set"}

                {" · "}

                {user.department ||
                  "Department not set"}

              </p>


              <div
                className="profile-info-grid"
              >

                <Info
                  icon={Building2}
                  k="Department"
                  v={
                    user.department ||
                    "Not set"
                  }
                />


                <Info
                  icon={GraduationCap}
                  k="Year"
                  v={
                    user.year
                      ? `Year ${user.year}`
                      : "Not set"
                  }
                />


                <Info
                  icon={Mail}
                  k="Email"
                  v={
                    user.email ||
                    "Not available"
                  }
                />


                <Info
                  icon={Phone}
                  k="Phone"
                  v={
                    user.phone ||
                    "Not set"
                  }
                />

              </div>


              <button
                className="btn btn-outline w-full"
                style={{
                  marginTop: 24
                }}
                onClick={() =>
                  setEditing(true)
                }
              >

                <Edit3 size={15} />

                Edit Profile

              </button>

            </>

          ) : (

            <>

              <h2
                style={{
                  fontWeight: 700,
                  fontSize: 20,
                  marginTop: 16,
                  marginBottom: 20
                }}
              >

                Edit Profile

              </h2>


              <div
                style={{
                  display: "grid",
                  gap: 14,
                  textAlign: "left"
                }}
              >


                {/* NAME */}

                <div
                  className="form-group"
                >

                  <label
                    className="form-label"
                  >
                    Name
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

                <div
                  className="form-group"
                >

                  <label
                    className="form-label"
                  >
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

                <div
                  className="form-group"
                >

                  <label
                    className="form-label"
                  >
                    Year
                  </label>

                  <input
                    type="text"
                    className="form-input"
                    value={year}
                    required
                    maxLength={1}
                    inputMode="numeric"
                    placeholder="Enter year (1-4)"
                    onChange={e => {

                      const value =
                        e.target.value.replace(
                          /\D/g,
                          ""
                        );

                      setYear(
                        value
                      );

                    }}
                  />

                </div>


                {/* PHONE */}

                <div
                  className="form-group"
                >

                  <label
                    className="form-label"
                  >
                    Phone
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
                        e.target.value.replace(
                          /\D/g,
                          ""
                        );

                      setPhone(
                        value
                      );

                    }}
                  />

                </div>


                {/* SAVE */}

                <button
                  type="button"
                  className="btn btn-primary w-full"
                  onClick={
                    saveProfile
                  }
                >

                  <Save size={15} />

                  Save Changes

                </button>


                {/* CANCEL */}

                <button
                  type="button"
                  className="btn btn-outline w-full"
                  onClick={
                    cancelEditing
                  }
                >

                  <X size={15} />

                  Cancel

                </button>

              </div>

            </>

          )}

        </div>


        {/* RIGHT SIDE */}

        <div
          className="lg-col-span-2"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24
          }}
        >


          {/* ACHIEVEMENTS */}

          <div
            className="card card-pad"
          >

            <h3
              style={{
                fontWeight: 700,
                marginBottom: 16
              }}
            >

              Achievements & Badges

            </h3>


            <div
              className="grid"
              style={{
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(160px,1fr))",

                gap: 16
              }}
            >

              <Badge
                icon={Award}
                title="Issue Champion"
                text="Reported 5+ resolved issues"
              />


              <Badge
                icon={Star}
                title="Community Star"
                text="Top contributor on Lost & Found"
              />


              <Badge
                icon={Zap}
                title="Fast Responder"
                text="Registered within 1hr of an event drop"
              />

            </div>

          </div>


          {/* ACTIVITY GRAPH */}

          <div
            className="card card-pad"
          >

            <h3
              style={{
                fontWeight: 700,
                marginBottom: 16
              }}
            >

              Activity Graph

            </h3>


            <div
              className="activity-bars"
            >

              {bars.map(
                (
                  value,
                  index
                ) => (

                  <div
                    className="bar-col"
                    key={index}
                  >

                    <div
                      className="bar"
                      style={{
                        height:
                          `${value * 9}%`
                      }}
                    />

                  </div>

                )
              )}

            </div>


            <p
              className="muted"
              style={{
                fontSize: 12,
                marginTop: 12
              }}
            >

              Contributions across the last 12 weeks

            </p>

          </div>


          {/* STATS */}

          <div
            className="grid"
            style={{
              gridTemplateColumns:
                "repeat(3,1fr)",

              gap: 16
            }}
          >

            <Stat
              number="8"
              label="Issues Reported"
            />


            <Stat
              number="5"
              label="Events Attended"
            />


            <Stat
              number="2"
              label="Items Returned"
            />

          </div>

        </div>

      </div>

    </AppLayout>

  );

}



function Info({
  icon: Icon,
  k,
  v
}) {

  return (

    <div
      className="profile-info-item"
    >

      <p
        className="k"
      >

        <Icon size={12} />

        {" "}

        {k}

      </p>


      <p
        className="v"
      >

        {v}

      </p>

    </div>

  );

}



function Badge({
  icon: Icon,
  title,
  text
}) {

  return (

    <div
      className="badge-tile card-tilt"
    >

      <div
        className="icon-wrap"
      >

        <Icon size={18} />

      </div>


      <p
        style={{
          fontSize: 14,
          fontWeight: 600
        }}
      >

        {title}

      </p>


      <p
        className="muted"
        style={{
          fontSize: 12,
          marginTop: 4
        }}
      >

        {text}

      </p>

    </div>

  );

}



function Stat({
  number,
  label
}) {

  return (

    <div
      className="card card-pad-sm text-center"
    >

      <p
        className="font-display"
        style={{
          fontWeight: 800,
          fontSize: 24
        }}
      >

        {number}

      </p>


      <p
        className="muted"
        style={{
          fontSize: 12,
          marginTop: 4
        }}
      >

        {label}

      </p>

    </div>

  );

}