import { useEffect, useState } from "react";

import { apiRequest } from "../services/api";

import {
  Search,
  Filter,
  Plus,
  MapPin,
  Clock,
  Phone,
  X,
  Send
} from "lucide-react";

import AppLayout from "../components/AppLayout";


export default function LostFound() {

  const [tab, setTab] =
    useState("lost");


  const [q, setQ] =
    useState("");


  const [items, setItems] =
    useState([]);


  const [loading, setLoading] =
    useState(true);


  const [fetchError, setFetchError] =
    useState("");


  const [showForm, setShowForm] =
    useState(false);


  const [title, setTitle] =
    useState("");


  const [type, setType] =
    useState("lost");


  const [description, setDescription] =
    useState("");


  const [location, setLocation] =
    useState("");


  const [contact, setContact] =
    useState("");


  const [submitting, setSubmitting] =
    useState(false);


  const [error, setError] =
    useState("");


  // FETCH LOST & FOUND ITEMS

  const fetchItems = async () => {

    setLoading(true);

    setFetchError("");


    try {

      const data =
        await apiRequest(
          "/lost-found"
        );


      setItems(
        data.items || []
      );

    } catch (error) {

      console.error(
        "Failed to fetch lost & found items:",
        error
      );


      setFetchError(
        error.message ||
        "Failed to load lost and found items."
      );

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    fetchItems();

  }, []);


  // OPEN POST FORM

  const openForm = () => {

    setType(tab);

    setTitle("");

    setDescription("");

    setLocation("");

    setContact("");

    setError("");

    setShowForm(true);

  };


  // CLOSE POST FORM

  const closeForm = () => {

    if (!submitting) {

      setShowForm(false);

      setError("");

    }

  };


  // SUBMIT LOST / FOUND ITEM

  const submitItem = async (e) => {

    e.preventDefault();


    setError("");


    const cleanTitle =
      title.trim();


    const cleanDescription =
      description.trim();


    const cleanLocation =
      location.trim();


    const cleanContact =
      contact.trim();


    // REQUIRED VALIDATION

    if (
      !cleanTitle ||
      !cleanDescription ||
      !cleanLocation ||
      !cleanContact
    ) {

      setError(
        "Please fill all required fields."
      );

      return;

    }


    // TITLE VALIDATION

    if (
      cleanTitle.length < 3 ||
      cleanTitle.length > 100
    ) {

      setError(
        "Item name must be between 3 and 100 characters."
      );

      return;

    }


    // DESCRIPTION VALIDATION

    if (
      cleanDescription.length < 5 ||
      cleanDescription.length > 1000
    ) {

      setError(
        "Description must be between 5 and 1000 characters."
      );

      return;

    }


    // LOCATION VALIDATION

    if (
      cleanLocation.length < 2 ||
      cleanLocation.length > 150
    ) {

      setError(
        "Location must be between 2 and 150 characters."
      );

      return;

    }


    // CONTACT VALIDATION

    if (
      cleanContact.length < 3 ||
      cleanContact.length > 100
    ) {

      setError(
        "Contact information must be between 3 and 100 characters."
      );

      return;

    }


    setSubmitting(true);


    try {

      const data =
        await apiRequest(
          "/lost-found",
          {
            method: "POST",

            body:
              JSON.stringify({

                title:
                  cleanTitle,

                type,

                description:
                  cleanDescription,

                location:
                  cleanLocation,

                contact:
                  cleanContact

              })

          }
        );


      // UPDATE LIST IMMEDIATELY

      setItems(
        previous => [

          data.item,

          ...previous

        ]
      );


      // SWITCH TO CORRECT TAB

      setTab(type);


      // CLOSE FORM

      setShowForm(false);


      // RESET FORM

      setTitle("");

      setDescription("");

      setLocation("");

      setContact("");


    } catch (error) {

      console.error(
        "Failed to post item:",
        error
      );


      setError(
        error.message ||
        "Failed to post item."
      );

    } finally {

      setSubmitting(false);

    }

  };


  // FILTER BY TAB + SEARCH

  const list =
    items.filter(
      item => {

        const itemTitle =
          item.title ||
          "";


        const searchQuery =
          q
            .trim()
            .toLowerCase();


        return (

          item.type === tab &&

          itemTitle
            .toLowerCase()
            .includes(
              searchQuery
            )

        );

      }
    );


  return (

    <AppLayout
      title="Lost & Found"
      subtitle="Reunite with what's missing, or return what you've found"
    >


      {/* TOP BAR */}

      <div
        className="flex md-flex-row flex-col"
        style={{
          gap: 12,
          marginBottom: 20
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
            placeholder="Search lost or found items..."
          />

        </div>


        <div
          className="flex"
          style={{
            gap: 8
          }}
        >

          <button
            type="button"
            className="btn btn-outline btn-sm"
          >

            <Filter size={15} />

            Filter

          </button>


          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={openForm}
          >

            <Plus size={15} />

            Post Item

          </button>

        </div>

      </div>


      {/* TABS */}

      <div
        className="tab-pill-group"
        style={{
          marginBottom: 24
        }}
      >

        {[
          "lost",
          "found"
        ].map(
          itemType => (

            <button
              type="button"
              key={itemType}
              className={`tab-pill ${
                tab === itemType
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setTab(
                  itemType
                )
              }
            >

              {itemType === "lost"
                ? "Lost Items"
                : "Found Items"}

            </button>

          )
        )}

      </div>


      {/* LOADING */}

      {loading && (

        <div className="empty-state">

          <p className="subtitle">
            Loading items...
          </p>

        </div>

      )}


      {/* FETCH ERROR */}

      {!loading &&
        fetchError && (

          <div className="empty-state">

            <p className="title">
              Unable to load items
            </p>

            <p className="subtitle">

              {fetchError}

            </p>


            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={fetchItems}
            >

              Try Again

            </button>

          </div>

        )}


      {/* EMPTY */}

      {!loading &&
        !fetchError &&
        !list.length && (

          <div className="empty-state">

            <div className="icon-wrap">

              <Search size={26} />

            </div>


            <p className="title">
              Nothing here yet
            </p>


            <p className="subtitle">

              No items match your search.
              Try a different keyword.

            </p>

          </div>

        )}


      {/* ITEMS */}

      {!loading &&
        !fetchError &&
        list.length > 0 && (

          <div
            className="grid"
            style={{
              gridTemplateColumns:
                "repeat(auto-fit,minmax(240px,1fr))",

              gap: 20
            }}
          >

            {list.map(
              item => (

                <div
                  className="card card-hover card-pad-sm"
                  key={item._id}
                >

                  <div className="item-card-thumb">

                    {item.title
                      ?.charAt(0)
                      ?.toUpperCase() ||
                      "?"}

                  </div>


                  <div className="flex items-start justify-between gap-2">

                    <p
                      style={{
                        fontWeight: 600,
                        fontSize: 14
                      }}
                    >

                      {item.title}

                    </p>


                    <span
                      className={`badge badge-${
                        item.type === "lost"
                          ? "amber"
                          : "emerald"
                      }`}
                    >

                      {item.type}

                    </span>

                  </div>


                  <p className="item-meta">

                    <MapPin size={12} />

                    {" "}

                    {item.location}

                  </p>


                  <p className="item-meta">

                    <Clock size={12} />

                    {" "}

                    {item.createdAt
                      ? new Date(
                          item.createdAt
                        ).toLocaleDateString()
                      : "Recently"}

                  </p>


                  <button
                    type="button"
                    className="btn btn-outline btn-sm w-full"
                    style={{
                      marginTop: 16
                    }}
                  >

                    <Phone size={15} />

                    {" "}

                    {item.contact}

                  </button>

                </div>

              )
            )}

          </div>

        )}


      {/* POST ITEM MODAL */}

      {showForm && (

        <div
          className="success-overlay show"
          style={{
            alignItems: "center",
            justifyContent: "center",
            padding: 20
          }}
        >

          <div
            className="card card-pad"
            style={{
              width: "100%",
              maxWidth: 520,
              position: "relative"
            }}
          >

            <button
              type="button"
              onClick={closeForm}
              disabled={submitting}
              className="btn btn-subtle btn-sm"
              style={{
                position: "absolute",
                top: 16,
                right: 16
              }}
            >

              <X size={16} />

            </button>


            <h2
              style={{
                fontWeight: 700,
                marginBottom: 6
              }}
            >
              Post an Item
            </h2>


            <p
              className="muted"
              style={{
                fontSize: 14,
                marginBottom: 20
              }}
            >
              Help someone recover their belongings.
            </p>


            <form
              className="grid"
              style={{
                gap: 16
              }}
              onSubmit={submitItem}
            >


              {/* TITLE */}

              <div className="form-group">

                <label className="form-label">
                  Item Name
                </label>


                <input
                  type="text"
                  className="form-input"
                  required
                  minLength={3}
                  maxLength={100}
                  value={title}
                  onChange={e =>
                    setTitle(
                      e.target.value
                    )
                  }
                  placeholder="e.g. Black Wallet"
                />

              </div>


              {/* TYPE */}

              <div className="form-group">

                <label className="form-label">
                  Item Type
                </label>


                <select
                  className="form-select"
                  value={type}
                  onChange={e =>
                    setType(
                      e.target.value
                    )
                  }
                >

                  <option value="lost">
                    Lost
                  </option>

                  <option value="found">
                    Found
                  </option>

                </select>

              </div>


              {/* LOCATION */}

              <div className="form-group">

                <label className="form-label">
                  Location
                </label>


                <input
                  type="text"
                  className="form-input"
                  required
                  minLength={2}
                  maxLength={150}
                  value={location}
                  onChange={e =>
                    setLocation(
                      e.target.value
                    )
                  }
                  placeholder="e.g. Block A, Room 204"
                />

              </div>


              {/* DESCRIPTION */}

              <div className="form-group">

                <label className="form-label">
                  Description
                </label>


                <textarea
                  className="form-textarea"
                  rows="3"
                  required
                  minLength={5}
                  maxLength={1000}
                  value={description}
                  onChange={e =>
                    setDescription(
                      e.target.value
                    )
                  }
                  placeholder="Describe the item..."
                />

              </div>


              {/* CONTACT */}

              <div className="form-group">

                <label className="form-label">
                  Contact Information
                </label>


                <input
                  type="text"
                  className="form-input"
                  required
                  minLength={3}
                  maxLength={100}
                  value={contact}
                  onChange={e =>
                    setContact(
                      e.target.value
                    )
                  }
                  placeholder="Phone number or email"
                />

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
                disabled={submitting}
              >

                <Send size={15} />

                {submitting
                  ? "Posting..."
                  : "Post Item"}

              </button>

            </form>

          </div>

        </div>

      )}

    </AppLayout>

  );

}