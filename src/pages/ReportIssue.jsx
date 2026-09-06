import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

import {
  Upload,
  Send,
  CheckCircle2,
  MapPin
} from "lucide-react";

import AppLayout from "../components/AppLayout";
import StatusBadge from "../components/StatusBadge";


export default function ReportIssue() {

  const [priority, setPriority] = useState("Medium");
  const [submitted, setSubmitted] = useState(false);
  const [preview, setPreview] = useState("");

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Electrical");
  const [location, setLocation] = useState("Block A");
  const [description, setDescription] = useState("");

  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  // FETCH ALL ISSUES FROM DATABASE
  const fetchIssues = async () => {

    try {

      const data =
        await apiRequest("/issues");


      console.log(
        "Issues fetched from database:",
        data
      );


      setIssues(
        data.issues || []
      );


      return data.issues || [];

    } catch (error) {

      console.error(
        "Failed to fetch issues:",
        error
      );

      throw error;

    }

  };


  // LOAD ISSUES ON PAGE OPEN
  useEffect(() => {

    fetchIssues()
      .catch(error => {

        setError(
          error.message ||
          "Failed to load issues."
        );

      });

  }, []);


  // SUBMIT ISSUE
  const submit = async (e) => {

    e.preventDefault();

    setLoading(true);
    setError("");

    try {

      // CREATE ISSUE IN DATABASE
      const data =
        await apiRequest(
          "/issues",
          {
            method: "POST",

            body: JSON.stringify({
              title,
              description,
              category,
              location,
              priority
            })
          }
        );


      console.log(
        "Issue creation response:",
        data
      );


      // IMPORTANT:
      // Fetch issues again from backend.
      // Do not manually add the POST response
      // to the frontend state.
      const updatedIssues =
        await fetchIssues();


      console.log(
        "Issues after refresh from API:",
        updatedIssues
      );


      // SHOW SUCCESS ONLY AFTER
      // THE DATABASE DATA IS FETCHED AGAIN
      setSubmitted(true);


      // RESET FORM
      setTitle("");
      setDescription("");
      setCategory("Electrical");
      setLocation("Block A");
      setPriority("Medium");
      setPreview("");


      setTimeout(() => {

        setSubmitted(false);

      }, 2600);


    } catch (error) {

      console.error(
        "Failed to submit issue:",
        error
      );


      setError(
        error.message ||
        "Something went wrong. Please try again."
      );

    } finally {

      setLoading(false);

    }

  };


  // IMAGE PREVIEW
  const handleImageChange = (e) => {

    const file =
      e.target.files?.[0];


    if (file) {

      // OPTIONAL FILE SIZE CHECK
      if (
        file.size >
        5 * 1024 * 1024
      ) {

        setError(
          "Image must be smaller than 5MB."
        );

        return;

      }


      setError("");


      setPreview(
        URL.createObjectURL(file)
      );

    }

  };


  return (

    <AppLayout
      title="Report an Issue"
      subtitle="Let campus maintenance know what needs fixing"
    >

      <div
        className="grid lg-grid-3"
        style={{
          gap: 24
        }}
      >


        {/* REPORT FORM */}

        <div
          className="card card-pad lg-col-span-2 relative"
          style={{
            overflow: "visible"
          }}
        >

          <form
            className="grid"
            style={{
              gap: 20
            }}
            onSubmit={submit}
          >


            {/* ISSUE TITLE */}

            <div className="form-group">

              <label className="form-label">
                Issue Title
              </label>

              <input
                className="form-input"
                required
                value={title}
                onChange={(e) =>
                  setTitle(
                    e.target.value
                  )
                }
                placeholder="e.g. Flickering tube-light in Room 204"
              />

            </div>


            {/* CATEGORY + LOCATION */}

            <div className="form-row">

              <div className="form-group">

                <label className="form-label">
                  Category
                </label>

                <select
                  className="form-select"
                  value={category}
                  onChange={(e) =>
                    setCategory(
                      e.target.value
                    )
                  }
                >

                  <option>
                    Electrical
                  </option>

                  <option>
                    Plumbing
                  </option>

                  <option>
                    Carpentry
                  </option>

                  <option>
                    Network
                  </option>

                  <option>
                    Other
                  </option>

                </select>

              </div>


              <div className="form-group">

                <label className="form-label">
                  Location
                </label>

                <select
                  className="form-select"
                  value={location}
                  onChange={(e) =>
                    setLocation(
                      e.target.value
                    )
                  }
                >

                  <option>
                    Block A
                  </option>

                  <option>
                    Block B
                  </option>

                  <option>
                    Block C
                  </option>

                  <option>
                    Hostel 1
                  </option>

                  <option>
                    Hostel 2
                  </option>

                  <option>
                    Library
                  </option>

                </select>

              </div>

            </div>


            {/* DESCRIPTION */}

            <div className="form-group">

              <label className="form-label">
                Description
              </label>

              <textarea
                className="form-textarea"
                rows="4"
                required
                value={description}
                onChange={(e) =>
                  setDescription(
                    e.target.value
                  )
                }
                placeholder="Describe the issue in a few lines..."
              />

            </div>


            {/* PRIORITY */}

            <div className="form-group">

              <label className="form-label">
                Priority
              </label>

              <div className="priority-group">

                {[
                  "Low",
                  "Medium",
                  "High"
                ].map((p) => (

                  <button
                    type="button"
                    key={p}
                    className={`priority-pill ${
                      priority === p
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      setPriority(p)
                    }
                  >

                    {p}

                  </button>

                ))}

              </div>

            </div>


            {/* IMAGE */}

            <div className="form-group">

              <label className="form-label">
                Upload Image
              </label>

              <label className="dropzone">

                <Upload size={22} />

                <p
                  style={{
                    fontSize: 14,
                    fontWeight: 500
                  }}
                >
                  Drag & drop an image here
                </p>

                <p
                  className="muted"
                  style={{
                    fontSize: 12
                  }}
                >
                  or click to browse · PNG, JPG up to 5MB
                </p>


                <input
                  type="file"
                  accept="image/*"
                  style={{
                    display: "none"
                  }}
                  onChange={
                    handleImageChange
                  }
                />


                {preview && (

                  <img
                    src={preview}
                    alt="Issue preview"
                    className="dropzone-preview"
                  />

                )}

              </label>

            </div>


            {/* ERROR */}

            {error && (

              <p
                style={{
                  color: "#dc2626",
                  fontSize: 14
                }}
              >

                {error}

              </p>

            )}


            {/* SUBMIT */}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >

              <Send size={15} />

              {loading
                ? "Submitting..."
                : "Submit Issue"}

            </button>

          </form>


          {/* SUCCESS */}

          {submitted && (

            <div className="success-overlay show">

              <div className="success-box scale-in">

                <div className="success-icon-wrap">

                  <CheckCircle2
                    size={28}
                  />

                </div>


                <p
                  style={{
                    fontWeight: 700
                  }}
                >
                  Issue submitted!
                </p>


                <p
                  className="muted"
                  style={{
                    fontSize: 14,
                    marginTop: 4
                  }}
                >
                  Your issue has been saved successfully.
                </p>

              </div>

            </div>

          )}

        </div>


        {/* RECENT ISSUES */}

        <div className="card card-pad">

          <h3
            style={{
              fontWeight: 700,
              fontSize: 14,
              marginBottom: 16
            }}
          >
            Recent Submitted Issues
          </h3>


          {issues.length === 0 ? (

            <p className="muted">
              No issues submitted yet.
            </p>

          ) : (

            issues
              .slice(0, 4)
              .map(
                (issue) => (

                  <div
                    className="mini-issue-card"
                    key={issue._id}
                  >

                    <div className="flex items-start justify-between gap-2">

                      <p
                        style={{
                          fontSize: 14,
                          fontWeight: 600
                        }}
                      >
                        {issue.title}
                      </p>


                      <StatusBadge>
                        {issue.status}
                      </StatusBadge>

                    </div>


                    <p className="item-meta">

                      <MapPin
                        size={11}
                      />

                      {" "}

                      {issue.location}

                    </p>


                    <p
                      className="subtle"
                      style={{
                        fontSize: 12
                      }}
                    >

                      {issue.category}

                      {" · "}

                      {issue.createdAt
                        ? new Date(
                            issue.createdAt
                          ).toLocaleDateString()
                        : "Just now"}

                    </p>

                  </div>

                )
              )

          )}

        </div>

      </div>

    </AppLayout>

  );

}