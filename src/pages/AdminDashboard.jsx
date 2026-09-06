import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

import {
  Users,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Package,
  PartyPopper,
  BarChart3,
  PieChart
} from "lucide-react";

import {
  Bar,
  Doughnut
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import AppLayout from "../components/AppLayout";

import {
  ISSUE_TREND,
  CATEGORY_SPLIT
} from "../data/campusData";

import StatusBadge from "../components/StatusBadge";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

const API_URL = "http://localhost:5000/api/issues";

export default function AdminDashboard() {

  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);


  // Fetch all real issues
  const fetchIssues = async () => {

    try {

      const response = await fetch(API_URL);
      const data = await response.json();

      if (response.ok) {
        setIssues(data.issues);
      }

    } catch (error) {

      console.error(
        "Failed to fetch issues:",
        error
      );

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    fetchIssues();

  }, []);


  // Update issue status
 const updateStatus = async (
  issueId,
  newStatus
) => {

  try {

    setUpdatingId(issueId);

    const data = await apiRequest(
      `/issues/${issueId}/status`,
      {
        method: "PATCH",

        body: JSON.stringify({
          status: newStatus
        })
      }
    );


    setIssues(previous =>
      previous.map(
        issue =>
          issue._id === issueId
            ? data.issue
            : issue
      )
    );

  } catch (error) {

    console.error(
      "Failed to update status:",
      error
    );

    alert(
      error.message ||
      "Could not update issue status"
    );

  } finally {

    setUpdatingId(null);

  }

};
  // Real counts
  const totalIssues = issues.length;

  const resolvedIssues =
    issues.filter(
      issue =>
        issue.status === "Resolved"
    ).length;

  const pendingIssues =
    issues.filter(
      issue =>
        issue.status === "Pending"
    ).length;


  const cards = [

    [
      Users,
      "2500",
      "Students",
      "#2563EB"
    ],

    [
      AlertTriangle,
      totalIssues,
      "Issues",
      "#F59E0B"
    ],

    [
      CheckCircle2,
      resolvedIssues,
      "Resolved",
      "#10B981"
    ],

    [
      Clock,
      pendingIssues,
      "Pending",
      "#EF4444"
    ],

    [
      Package,
      "27",
      "Lost Items",
      "#2563EB"
    ],

    [
      PartyPopper,
      "9",
      "Events",
      "#10B981"
    ]

  ];


  // Charts are still using sample historical data
  const bar = {

    labels:
      ISSUE_TREND.map(
        item => item.month
      ),

    datasets: [

      {
        label: "Reported",

        data:
          ISSUE_TREND.map(
            item => item.reported
          ),

        backgroundColor:
          "#2563EB"
      },

      {
        label: "Resolved",

        data:
          ISSUE_TREND.map(
            item => item.resolved
          ),

        backgroundColor:
          "#10B981"
      }

    ]

  };


  const pie = {

    labels:
      CATEGORY_SPLIT.map(
        item => item.name
      ),

    datasets: [

      {
        data:
          CATEGORY_SPLIT.map(
            item => item.value
          ),

        backgroundColor:
          CATEGORY_SPLIT.map(
            item => item.color
          ),

        borderWidth: 0
      }

    ]

  };


  return (

    <AppLayout
      title="Admin Dashboard"
      subtitle="Campus-wide analytics and moderation"
    >

      {/* STAT CARDS */}

      <div
        className="grid"
        style={{
          gridTemplateColumns:
            "repeat(auto-fit,minmax(120px,1fr))",

          gap: 16,

          marginBottom: 24
        }}
      >

        {cards.map(
          ([Icon, number, label, color]) => (

            <div
              className="card admin-mini-card"
              key={label}
            >

              <div
                className="admin-mini-icon"
                style={{
                  background:
                    `${color}1A`
                }}
              >

                <Icon
                  size={16}
                  style={{
                    color
                  }}
                />

              </div>


              <p
                className="font-display"
                style={{
                  fontWeight: 700,
                  fontSize: 18
                }}
              >

                {loading
                  ? "..."
                  : number}

              </p>


              <p
                className="muted"
                style={{
                  fontSize: 11
                }}
              >

                {label}

              </p>

            </div>

          )
        )}

      </div>


      {/* CHARTS */}

      <div
        className="grid lg-grid-3"
        style={{
          gap: 20,
          marginBottom: 24
        }}
      >

        {/* BAR CHART */}

        <div className="card card-pad lg-col-span-2">

          <div
            className="flex items-center gap-2"
            style={{
              marginBottom: 16
            }}
          >

            <BarChart3 size={16} />

            <h3
              style={{
                fontWeight: 700
              }}
            >
              Monthly Issue Volume
            </h3>

          </div>


          <div
            style={{
              height: 220
            }}
          >

            <Bar
              data={bar}
              options={{
                responsive: true,
                maintainAspectRatio: false
              }}
            />

          </div>

        </div>


        {/* PIE CHART */}

        <div className="card card-pad">

          <div
            className="flex items-center gap-2"
            style={{
              marginBottom: 16
            }}
          >

            <PieChart size={16} />

            <h3
              style={{
                fontWeight: 700
              }}
            >
              Category Split
            </h3>

          </div>


          <div
            style={{
              height: 180
            }}
          >

            <Doughnut
              data={pie}
              options={{
                responsive: true,

                maintainAspectRatio:
                  false,

                plugins: {

                  legend: {
                    display: false
                  }

                }

              }}
            />

          </div>


          <div className="chart-legend">

            {CATEGORY_SPLIT.map(
              item => (

                <div
                  key={item.name}
                >

                  <span
                    className="dot"
                    style={{
                      background:
                        item.color
                    }}
                  />

                  {" "}

                  {item.name}

                </div>

              )
            )}

          </div>

        </div>

      </div>


      {/* RECENT REPORTS */}

      <div className="card card-pad">

        <div
          className="flex items-center justify-between"
          style={{
            marginBottom: 16,
            flexWrap: "wrap",
            gap: 8
          }}
        >

          <h3
            style={{
              fontWeight: 700
            }}
          >
            Recent Reports
          </h3>


          <div
            className="flex"
            style={{
              gap: 8
            }}
          >

            {[
              "Manage Notices",
              "Manage Events",
              "Manage Students"
            ].map(
              item => (

                <button
                  className="btn btn-subtle btn-sm"
                  key={item}
                >
                  {item}
                </button>

              )
            )}

          </div>

        </div>


        <div
          className="scrollbar"
          style={{
            overflowX: "auto"
          }}
        >

          <table className="admin-table">

            <thead>

              <tr>

                <th>ID</th>

                <th>Issue</th>

                <th>Category</th>

                <th>Location</th>

                <th>Priority</th>

                <th>Status</th>

              </tr>

            </thead>


            <tbody>

              {issues.map(
                issue => (

                  <tr
                    key={issue._id}
                  >

                    <td
                      style={{
                        fontFamily:
                          "monospace",

                        fontSize: 12
                      }}
                    >

                      {issue._id.slice(-6)}

                    </td>


                    <td
                      style={{
                        fontWeight: 500
                      }}
                    >

                      {issue.title}

                    </td>


                    <td>

                      {issue.category}

                    </td>


                    <td>

                      {issue.location}

                    </td>


                    <td>

                      <StatusBadge>

                        {issue.priority}

                      </StatusBadge>

                    </td>


                    {/* STATUS SELECT */}

                    <td>

                      <select
                        className="form-select"
                        value={
                          issue.status
                        }

                        disabled={
                          updatingId ===
                          issue._id
                        }

                        onChange={(e) =>
                          updateStatus(
                            issue._id,
                            e.target.value
                          )
                        }
                      >

                        <option>
                          Pending
                        </option>

                        <option>
                          In Progress
                        </option>

                        <option>
                          Resolved
                        </option>

                      </select>

                    </td>

                  </tr>

                )
              )}


              {!loading &&
                issues.length === 0 && (

                  <tr>

                    <td
                      colSpan="6"
                      style={{
                        textAlign:
                          "center",

                        padding: 24
                      }}
                    >

                      No issues found.

                    </td>

                  </tr>

                )}

            </tbody>

          </table>

        </div>

      </div>

    </AppLayout>

  );

}