import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Pin,
  Heart,
  Bookmark,
  ChevronLeft
} from "lucide-react";

import AppLayout from "../components/AppLayout";

const API_URL = "http://localhost:5000/api/notices";

export default function Notices() {

  const [q, setQ] = useState("");
  const [tag, setTag] = useState("All");
  const [selected, setSelected] = useState(null);

  const [likes, setLikes] = useState({});
  const [saved, setSaved] = useState({});

  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);


  // FETCH NOTICES FROM BACKEND
  useEffect(() => {

    const fetchNotices = async () => {

      try {

        const response =
          await fetch(API_URL);

        const data =
          await response.json();

        if (response.ok) {

          setNotices(
            data.notices
          );

        }

      } catch (error) {

        console.error(
          "Failed to fetch notices:",
          error
        );

      } finally {

        setLoading(false);

      }

    };


    fetchNotices();

  }, []);


  // FORMAT MONGODB DATE
  const formatDate = date => {

    return new Date(date)
      .toLocaleDateString(
        "en-IN",
        {
          day: "numeric",
          month: "short",
          year: "numeric"
        }
      );

  };


  // SEARCH + FILTER
  const list = useMemo(() => {

    return notices.filter(notice => {

      const matchesTag =
        tag === "All" ||
        notice.tag === tag;


      const matchesSearch =
        notice.title
          .toLowerCase()
          .includes(
            q.toLowerCase()
          );


      return (
        matchesTag &&
        matchesSearch
      );

    });

  }, [
    notices,
    q,
    tag
  ]);


  const n = selected;


  // NOTICE DETAIL PAGE
  if (n) {

    return (

      <AppLayout
        title="Notice Board"
        subtitle="Every circular and update, in one feed"
      >

        <button
          className="btn btn-subtle btn-sm"
          style={{
            marginBottom: 20
          }}
          onClick={() =>
            setSelected(null)
          }
        >

          <ChevronLeft size={15} />

          Back to Notices

        </button>


        <div className="card card-pad">

          <div className="flex items-center gap-2">

            <span
              className={`badge badge-${
                n.pinned
                  ? "amber"
                  : "blue"
              }`}
            >

              {n.tag}

            </span>


            {n.pinned && (
              <Pin size={15} />
            )}

          </div>


          <h2
            style={{
              fontWeight: 800,
              fontSize: 28,
              marginTop: 16
            }}
          >

            {n.title}

          </h2>


          <p
            className="muted"
            style={{
              marginTop: 8
            }}
          >

            {formatDate(
              n.createdAt
            )}

          </p>


          <p
            style={{
              lineHeight: 1.8,
              marginTop: 24
            }}
          >

            {n.body}

          </p>


          <div
            className="flex items-center gap-3 notice-actions"
            style={{
              marginTop: 32,
              paddingTop: 20,
              borderTop:
                "1px solid var(--border)"
            }}
          >

            {/* LIKE */}

            <button
              onClick={() =>
                setLikes(current => ({
                  ...current,

                  [n._id]:
                    !current[n._id]

                }))
              }
            >

              <Heart size={15} />

              {(n.likes || 0) +
                (likes[n._id]
                  ? 1
                  : 0)}

            </button>


            {/* SAVE */}

            <button
              onClick={() =>
                setSaved(current => ({
                  ...current,

                  [n._id]:
                    !current[n._id]

                }))
              }
            >

              <Bookmark size={15} />

              {saved[n._id]
                ? "Saved"
                : "Save"}

            </button>

          </div>

        </div>

      </AppLayout>

    );

  }


  // MAIN NOTICE PAGE
  return (

    <AppLayout
      title="Notice Board"
      subtitle="Every circular and update, in one feed"
    >

      {/* SEARCH + FILTERS */}

      <div
        className="flex md-flex-row flex-col"
        style={{
          gap: 12,
          marginBottom: 24
        }}
      >

        <div className="searchbar flex-1">

          <Search size={16} />

          <input
            value={q}

            onChange={e =>
              setQ(
                e.target.value
              )
            }

            placeholder="Search notices..."
          />

        </div>


        <div className="notice-tags scrollbar">

          {[
            "All",
            "Exams",
            "Holiday",
            "Academic",
            "Facility"
          ].map(currentTag => (

            <button
              key={currentTag}

              className={`notice-filter-pill ${
                tag === currentTag
                  ? "active"
                  : ""
              }`}

              onClick={() =>
                setTag(
                  currentTag
                )
              }
            >

              {currentTag}

            </button>

          ))}

        </div>

      </div>


      {/* LOADING */}

      {loading && (

        <div className="empty-state">

          <p className="subtitle">

            Loading notices...

          </p>

        </div>

      )}


      {/* EMPTY STATE */}

      {!loading &&
        list.length === 0 && (

          <div className="empty-state">

            <div className="icon-wrap">

              <Search size={26} />

            </div>


            <p className="title">

              No notices found

            </p>


            <p className="subtitle">

              Try a different search
              or category.

            </p>

          </div>

        )}


      {/* NOTICES */}

      {!loading &&
        list.length > 0 && (

          <div
            className="grid"
            style={{
              gap: 16
            }}
          >

            {list.map(notice => (

              <div
                className="card card-hover notice-row"

                key={
                  notice._id
                }
              >

                <div
                  className={`notice-icon badge-${
                    notice.pinned
                      ? "amber"
                      : "blue"
                  }`}
                >

                  {notice.pinned
                    ? <Pin size={16} />
                    : <Bookmark size={16} />
                  }

                </div>


                <div
                  className="flex-1"

                  style={{
                    cursor:
                      "pointer"
                  }}

                  onClick={() =>
                    setSelected(
                      notice
                    )
                  }
                >

                  <div className="flex items-center gap-2">

                    <span
                      className={`badge badge-${
                        notice.pinned
                          ? "amber"
                          : "blue"
                      }`}
                    >

                      {notice.tag}

                    </span>


                    {notice.pinned && (

                      <span
                        className="muted"
                        style={{
                          fontSize: 12
                        }}
                      >

                        Pinned

                      </span>

                    )}

                  </div>


                  <p
                    style={{
                      fontWeight: 700,
                      marginTop: 8
                    }}
                  >

                    {notice.title}

                  </p>


                  <p
                    className="muted"
                    style={{
                      fontSize: 12,
                      marginTop: 4
                    }}
                  >

                    {formatDate(
                      notice.createdAt
                    )}

                  </p>

                </div>

              </div>

            ))}

          </div>

        )}

    </AppLayout>

  );

}