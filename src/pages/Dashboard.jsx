import {
  useEffect,
  useState
} from "react";

import {
  AlertTriangle,
  CheckCircle2,
  Package,
  PartyPopper,
  TrendingUp,
  Search,
  Megaphone
} from "lucide-react";

import {
  Link
} from "react-router-dom";

import {
  Line
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

import AppLayout from "../components/AppLayout";

import {
  apiRequest,
  getCurrentUser
} from "../services/api";


ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);


export default function Dashboard() {

  const [
    issues,
    setIssues
  ] = useState([]);


  const [
    events,
    setEvents
  ] = useState([]);


  const [
    registeredEvents,
    setRegisteredEvents
  ] = useState([]);


  const [
    items,
    setItems
  ] = useState([]);


  const [
    notices,
    setNotices
  ] = useState([]);


  const [
    loading,
    setLoading
  ] = useState(true);


  const currentUser =
    getCurrentUser();


  // FETCH ALL DASHBOARD DATA

  useEffect(() => {

    const loadDashboard =
      async () => {

        try {

          const results =
            await Promise.allSettled([

              apiRequest(
                "/issues"
              ),

              apiRequest(
                "/events"
              ),

              apiRequest(
                "/events/registrations/me"
              ),

              apiRequest(
                "/lost-found"
              ),

              apiRequest(
                "/notices"
              )

            ]);


          const [

            issuesResult,
            eventsResult,
            registrationsResult,
            lostFoundResult,
            noticesResult

          ] = results;


          // ISSUES

          if (
            issuesResult.status ===
            "fulfilled"
          ) {

            setIssues(
              issuesResult.value
                .issues || []
            );

          } else {

            console.error(
              "Issues API failed:",
              issuesResult.reason
            );

          }


          // EVENTS

          if (
            eventsResult.status ===
            "fulfilled"
          ) {

            setEvents(
              eventsResult.value
                .events || []
            );

          } else {

            console.error(
              "Events API failed:",
              eventsResult.reason
            );

          }


          // REGISTERED EVENTS

          if (
            registrationsResult.status ===
            "fulfilled"
          ) {

            setRegisteredEvents(
              registrationsResult.value
                .eventIds || []
            );

          } else {

            console.error(
              "Registrations API failed:",
              registrationsResult.reason
            );

          }


          // LOST & FOUND

          if (
            lostFoundResult.status ===
            "fulfilled"
          ) {

            setItems(
              lostFoundResult.value
                .items || []
            );

          } else {

            console.error(
              "Lost & Found API failed:",
              lostFoundResult.reason
            );

          }


          // NOTICES

          if (
            noticesResult.status ===
            "fulfilled"
          ) {

            setNotices(
              noticesResult.value
                .notices || []
            );

          } else {

            console.error(
              "Notices API failed:",
              noticesResult.reason
            );

          }

        } catch (
          error
        ) {

          console.error(
            "Failed to load dashboard:",
            error
          );

        } finally {

          setLoading(
            false
          );

        }

      };


    loadDashboard();

  }, []);


  // REAL ISSUE STATISTICS

  const pendingIssues =
    issues.filter(
      issue =>
        issue.status ===
        "Pending"
    ).length;


  const resolvedIssues =
    issues.filter(
      issue =>
        issue.status ===
        "Resolved"
    ).length;


  // LOST ITEMS COUNT

  const lostItems =
    items.filter(
      item =>
        item.type ===
        "lost"
    ).length;


  // DASHBOARD STATS

  const stats = [

    [

      AlertTriangle,

      pendingIssues,

      "Pending Issues",

      "var(--amber)",

      "rgba(245,158,11,.1)"

    ],

    [

      CheckCircle2,

      resolvedIssues,

      "Resolved Issues",

      "var(--emerald)",

      "rgba(16,185,129,.1)"

    ],

    [

      Package,

      lostItems,

      "Lost Items",

      "var(--blue)",

      "rgba(37,99,235,.1)"

    ],

    [

      PartyPopper,

      registeredEvents.length,

      "Registered Events",

      "var(--blue)",

      "rgba(37,99,235,.1)"

    ]

  ];


  // QUICK ACTIONS

  const actions = [

    [

      AlertTriangle,

      "Report Issue",

      "/report-issue"

    ],

    [

      Search,

      "Report Lost Item",

      "/lost-found"

    ],

    [

      Megaphone,

      "View Notices",

      "/notices"

    ],

    [

      PartyPopper,

      "Register Event",

      "/events"

    ]

  ];


  // RECENT ISSUE ACTIVITY

  const issueActivity =
    issues
      .slice(
        0,
        4
      )
      .map(
        issue => {

          let Icon =
            AlertTriangle;


          let color =
            "var(--blue)";


          let background =
            "rgba(37,99,235,.1)";


          if (
            issue.status ===
            "Resolved"
          ) {

            Icon =
              CheckCircle2;


            color =
              "var(--emerald)";


            background =
              "rgba(16,185,129,.1)";

          }


          return [

            `Issue "${issue.title}" is ${issue.status}`,

            issue.updatedAt
              ? new Date(
                  issue.updatedAt
                ).toLocaleDateString()
              : "Recently",

            Icon,

            color,

            background

          ];

        }
      );


  // RECENT ACTIVITY

  const activity =
    issueActivity.length > 0
      ? issueActivity
      : [

          [

            "No recent issue activity",

            "No issues submitted yet",

            AlertTriangle,

            "var(--amber)",

            "rgba(245,158,11,.1)"

          ]

        ];


  // UPCOMING EVENTS

  const today =
    new Date();


  today.setHours(
    0,
    0,
    0,
    0
  );


  const upcomingEvents =
    events
      .filter(
        event =>
          new Date(
            event.date
          ) >= today
      )
      .sort(
        (a, b) =>
          new Date(
            a.date
          ) -
          new Date(
            b.date
          )
      )
      .slice(
        0,
        2
      )
      .map(
        event => [

          event.title,

          new Date(
            event.date
          ).toLocaleDateString(
            "en-IN",
            {

              day:
                "numeric",

              month:
                "short",

              year:
                "numeric"

            }
          )

        ]
      );


  // LATEST REAL NOTICES

  const latestNotices =
    notices
      .slice(
        0,
        2
      )
      .map(
        notice => [

          notice.title,

          notice.createdAt
            ? new Date(
                notice.createdAt
              ).toLocaleDateString(
                "en-IN",
                {

                  day:
                    "numeric",

                  month:
                    "short",

                  year:
                    "numeric"

                }
              )
            : "Recently"

        ]
      );


  // =====================================================
  // REAL ISSUE CHART DATA
  // LAST 6 MONTHS
  // =====================================================

  const monthData =
    [];


  for (
    let i = 5;
    i >= 0;
    i--
  ) {

    const monthStart =
      new Date();


    monthStart.setDate(
      1
    );


    monthStart.setMonth(
      monthStart.getMonth() -
      i
    );


    monthStart.setHours(
      0,
      0,
      0,
      0
    );


    const nextMonthStart =
      new Date(
        monthStart.getFullYear(),

        monthStart.getMonth() + 1,

        1
      );


    // COUNT ISSUES REPORTED
    // IN THIS MONTH

    const reportedCount =
      issues.filter(
        issue => {

          if (
            !issue.createdAt
          ) {

            return false;

          }


          const createdDate =
            new Date(
              issue.createdAt
            );


          return (

            createdDate >=
              monthStart &&

            createdDate <
              nextMonthStart

          );

        }
      ).length;


    // COUNT ISSUES RESOLVED
    // IN THIS MONTH

    const resolvedCount =
      issues.filter(
        issue => {

          if (
            issue.status !==
              "Resolved" ||

            !issue.updatedAt
          ) {

            return false;

          }


          const resolvedDate =
            new Date(
              issue.updatedAt
            );


          return (

            resolvedDate >=
              monthStart &&

            resolvedDate <
              nextMonthStart

          );

        }
      ).length;


    monthData.push({

      label:
        monthStart.toLocaleDateString(
          "en-IN",
          {

            month:
              "short"

          }
        ),

      reported:
        reportedCount,

      resolved:
        resolvedCount

    });

  }


  // CHART DATA

  const chart = {

    labels:
      monthData.map(
        month =>
          month.label
      ),

    datasets: [

      {

        label:
          "Reported",

        data:
          monthData.map(
            month =>
              month.reported
          ),

        borderColor:
          "#2563EB",

        backgroundColor:
          "rgba(37,99,235,.1)",

        tension:
          0.4,

        fill:
          true,

        borderWidth:
          2,

        pointRadius:
          4,

        pointHoverRadius:
          6

      },

      {

        label:
          "Resolved",

        data:
          monthData.map(
            month =>
              month.resolved
          ),

        borderColor:
          "#10B981",

        backgroundColor:
          "rgba(16,185,129,.05)",

        tension:
          0.4,

        fill:
          true,

        borderWidth:
          2,

        pointRadius:
          4,

        pointHoverRadius:
          6

      }

    ]

  };


  // CHART OPTIONS

  const chartOptions = {

    responsive:
      true,


    maintainAspectRatio:
      false,


    interaction: {

      mode:
        "index",

      intersect:
        false

    },


    plugins: {

      legend: {

        position:
          "top",

        align:
          "end"

      },


      tooltip: {

        enabled:
          true

      }

    },


    scales: {

      y: {

        beginAtZero:
          true,


        ticks: {

          precision:
            0,


          stepSize:
            1

        },


        grid: {

          color:
            "rgba(128,128,128,0.1)"

        }

      },


      x: {

        grid: {

          display:
            false

        }

      }

    }

  };


  return (

    <AppLayout
      title={`Welcome back${
        currentUser?.name
          ? `, ${currentUser.name}`
          : ""
      }`}
      subtitle="Here's what's happening on campus today"
    >


      {/* STATS */}

      <div
        className="grid grid-4"
        data-stagger="60"
        style={{

          gap:
            20,

          marginBottom:
            24

        }}
      >

        {stats.map(
          (

            [

              Icon,
              value,
              label,
              color,
              background

            ]

          ) => (

            <div
              className="card card-hover card-pad-sm fade-in"
              key={label}
            >

              <div className="flex items-center justify-between">

                <div
                  className="stat-card-icon"
                  style={{
                    background
                  }}
                >

                  <Icon
                    size={18}
                    style={{
                      color
                    }}
                  />

                </div>


                <TrendingUp
                  size={14}
                  style={{
                    color:
                      "var(--emerald)"
                  }}
                />

              </div>


              <p className="stat-value">

                {loading
                  ? "..."
                  : value}

              </p>


              <p className="stat-label">

                {label}

              </p>

            </div>

          )
        )}

      </div>


      {/* CHART + QUICK ACTIONS */}

      <div
        className="grid lg-grid-3 reveal"
        style={{

          gap:
            20,

          marginBottom:
            24

        }}
      >

        <div className="card card-pad lg-col-span-2">

          <div
            className="flex items-center justify-between"
            style={{
              marginBottom:
                20
            }}
          >

            <h3
              style={{
                fontWeight:
                  700
              }}
            >

              Issues: Reported vs Resolved

            </h3>


            <span className="badge badge-blue">

              Last 6 months

            </span>

          </div>


          <div
            style={{
              height:
                220
            }}
          >

            <Line
              data={chart}
              options={chartOptions}
            />

          </div>

        </div>


        {/* QUICK ACTIONS */}

        <div className="card card-pad">

          <h3
            style={{

              fontWeight:
                700,

              marginBottom:
                20

            }}
          >

            Quick Actions

          </h3>


          <div className="quick-grid">

            {actions.map(
              (

                [
                  Icon,
                  label,
                  to
                ]

              ) => (

                <Link
                  to={to}
                  className="quick-item"
                  key={label}
                >

                  <Icon size={20} />

                  <span>

                    {label}

                  </span>

                </Link>

              )
            )}

          </div>

        </div>

      </div>


      {/* ACTIVITY */}

      <div
        className="grid lg-grid-3 reveal"
        style={{

          gap:
            20,

          marginBottom:
            24

        }}
      >

        <div className="card card-pad lg-col-span-2">

          <h3
            style={{

              fontWeight:
                700,

              marginBottom:
                20

            }}
          >

            Recent Activity

          </h3>


          {activity.map(
            (

              [
                text,
                time,
                Icon,
                color,
                background
              ],

              index

            ) => (

              <div
                className="activity-item"
                key={`${text}-${index}`}
              >

                {index <
                  activity.length - 1 && (

                  <span className="activity-line" />

                )}


                <div
                  className="activity-icon"
                  style={{
                    background
                  }}
                >

                  <Icon
                    size={14}
                    style={{
                      color
                    }}
                  />

                </div>


                <div>

                  <p className="activity-text">

                    {text}

                  </p>


                  <p className="activity-time">

                    {time}

                  </p>

                </div>

              </div>

            )
          )}

        </div>


        {/* EVENTS + NOTICES */}

        <div
          className="flex-col"
          style={{

            display:
              "flex",

            gap:
              20

          }}
        >

          <Mini
            title="Upcoming Events"
            items={
              upcomingEvents.length > 0

                ? upcomingEvents

                : [

                    [

                      "No upcoming events",

                      "Check back later"

                    ]

                  ]
            }
          />


          <Mini
            title="Latest Notices"
            items={
              latestNotices.length > 0

                ? latestNotices

                : [

                    [

                      "No notices available",

                      "Check back later"

                    ]

                  ]
            }
          />

        </div>

      </div>

    </AppLayout>

  );

}


function Mini({
  title,
  items
}) {

  return (

    <div className="card card-pad">

      <h3
        style={{

          fontWeight:
            700,

          fontSize:
            14,

          marginBottom:
            16

        }}
      >

        {title}

      </h3>


      {items.map(
        (

          [
            text,
            date
          ],

          index

        ) => (

          <div
            key={`${text}-${index}`}
            style={{

              padding:
                "10px 0",

              borderBottom:
                "1px solid var(--border)"

            }}
          >

            <p
              style={{

                fontWeight:
                  600,

                fontSize:
                  13

              }}
            >

              {text}

            </p>


            <p
              className="muted"
              style={{

                fontSize:
                  12,

                marginTop:
                  3

              }}
            >

              {date}

            </p>

          </div>

        )
      )}

    </div>

  );

} 