import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

import {
  Zap,
  ClipboardList,
  Megaphone,
  PartyPopper,
  Calendar,
  Clock,
  MapPin
} from "lucide-react";

import AppLayout from "../components/AppLayout";

const icons = {
  Hackathon: Zap,
  Workshop: ClipboardList,
  Seminar: Megaphone,
  Fest: PartyPopper
};

export default function Events() {

  const [tab, setTab] = useState("upcoming");

  const [registered, setRegistered] =
    useState([]);

  const [events, setEvents] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  // LOAD EVENTS + USER REGISTRATIONS

  useEffect(() => {

    const loadEventsAndRegistrations =
      async () => {

        try {

          const [
            eventsData,
            registrationsData
          ] = await Promise.all([
            apiRequest("/events"),
            apiRequest(
              "/events/registrations/me"
            )
          ]);


          setEvents(
            eventsData.events
          );


          setRegistered(
            registrationsData.eventIds
          );

        } catch (error) {

          console.error(
            "Failed to load events:",
            error
          );

        } finally {

          setLoading(false);

        }

      };


    loadEventsAndRegistrations();

  }, []);


  // CHECK WHETHER EVENT IS UPCOMING

  const isUpcoming = event => {

    const eventDate =
      new Date(event.date);


    const today =
      new Date();


    today.setHours(
      0,
      0,
      0,
      0
    );


    return eventDate >= today;

  };


  // FILTER UPCOMING / PAST EVENTS

  const list =
    events.filter(event =>

      tab === "upcoming"
        ? isUpcoming(event)
        : !isUpcoming(event)

    );


  // FORMAT DATE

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


  // REGISTER FOR EVENT

  const handleRegister =
    async eventId => {

      try {

        const data =
          await apiRequest(
            `/events/${eventId}/register`,
            {
              method: "POST"
            }
          );


        // ADD EVENT TO REGISTERED LIST

        setRegistered(
          previous => [

            ...previous,
            eventId

          ]
        );


        // UPDATE EVENT DATA

        setEvents(
          previous =>

            previous.map(event =>

              event._id === eventId
                ? data.event
                : event

            )

        );


        alert(
          "Registered successfully!"
        );

      } catch (error) {

        console.error(
          "Registration failed:",
          error
        );


        alert(
          error.message ||
          "Could not register for event"
        );

      }

    };


  return (

    <AppLayout
      title="Events"
      subtitle="Hackathons, workshops and fests happening on campus"
    >


      {/* TABS */}

      <div
        className="tab-pill-group"
        style={{
          marginBottom: 24
        }}
      >

        {[
          "upcoming",
          "past"
        ].map(
          currentTab => (

            <button
              key={currentTab}
              className={`tab-pill ${
                tab === currentTab
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setTab(currentTab)
              }
            >

              {currentTab === "upcoming"
                ? "Upcoming Events"
                : "Past Events"
              }

            </button>

          )
        )}

      </div>


      {/* LOADING */}

      {loading && (

        <div className="empty-state">

          <p className="subtitle">
            Loading events...
          </p>

        </div>

      )}


      {/* EMPTY STATE */}

      {!loading &&
        !list.length && (

          <div className="empty-state">

            <div className="icon-wrap">

              <Calendar size={26} />

            </div>


            <p className="title">
              No events found
            </p>


            <p className="subtitle">

              {tab === "upcoming"
                ? "No upcoming events at the moment."
                : "No past events found."
              }

            </p>

          </div>

        )}


      {/* EVENTS */}

      {!loading &&
        list.length > 0 && (

          <div
            className="grid md-grid-2"
            style={{
              gap: 20,
              marginBottom: 40
            }}
          >

            {list.map(event => {

              const Icon =
                icons[event.type] ||
                Calendar;


              const upcoming =
                isUpcoming(event);


              const seatsLeft =
                event.totalSeats -
                event.registeredCount;


              const isRegistered =
                registered.includes(
                  event._id
                );


              return (

                <div
                  className="card card-hover event-card"
                  key={event._id}
                >

                  <div className="decor" />


                  {/* EVENT HEADER */}

                  <div className="flex items-start justify-between relative">

                    <div className="flex items-center gap-3">

                      <div className="event-icon">

                        <Icon size={18} />

                      </div>


                      <span className="badge badge-blue">

                        {event.type}

                      </span>

                    </div>


                    {/* COUNTDOWN */}

                    {upcoming && (

                      <div className="countdown-chip">

                        <div>

                          <p className="num">

                            {Math.max(

                              0,

                              Math.ceil(
                                (
                                  new Date(
                                    event.date
                                  ) -
                                  new Date()
                                ) /
                                (
                                  1000 *
                                  60 *
                                  60 *
                                  24
                                )
                              )

                            )}

                          </p>


                          <p className="lbl">
                            days
                          </p>

                        </div>

                      </div>

                    )}

                  </div>


                  {/* EVENT TITLE */}

                  <h3
                    style={{
                      fontWeight: 700,
                      fontSize: 18,
                      marginTop: 16
                    }}
                  >

                    {event.title}

                  </h3>


                  {/* EVENT DETAILS */}

                  <div
                    className="flex flex-wrap muted"
                    style={{
                      gap: "16px 4px",
                      marginTop: 12,
                      fontSize: 12
                    }}
                  >

                    <span className="flex items-center gap-1">

                      <Calendar size={12} />

                      {formatDate(
                        event.date
                      )}

                    </span>


                    <span className="flex items-center gap-1">

                      <Clock size={12} />

                      {event.time}

                    </span>


                    <span className="flex items-center gap-1">

                      <MapPin size={12} />

                      {event.venue}

                    </span>

                  </div>


                  {/* REGISTER SECTION */}

                  {upcoming ? (

                    <div
                      className="flex items-center justify-between"
                      style={{
                        marginTop: 20
                      }}
                    >

                      <p
                        className="muted"
                        style={{
                          fontSize: 12
                        }}
                      >

                        {seatsLeft > 0
                          ? `${seatsLeft} seats left`
                          : "No seats left"
                        }

                      </p>


                      <button
                        className="btn btn-primary btn-sm"

                        disabled={
                          isRegistered ||
                          seatsLeft <= 0
                        }

                        onClick={() =>
                          handleRegister(
                            event._id
                          )
                        }
                      >

                        {isRegistered
                          ? "Registered"
                          : seatsLeft <= 0
                            ? "Full"
                            : "Register"
                        }

                      </button>

                    </div>

                  ) : (

                    <span
                      className="badge badge-slate"
                      style={{
                        marginTop: 16,
                        display: "inline-flex"
                      }}
                    >

                      Event concluded

                    </span>

                  )}

                </div>

              );

            })}

          </div>

        )}


      {/* TIMELINE */}

      {!loading &&
        events.length > 0 && (

          <>

            <h3
              style={{
                fontWeight: 700,
                marginBottom: 20
              }}
            >

              Timeline

            </h3>


            <div className="timeline">

              {events.map(event => (

                <div
                  className="timeline-item"
                  key={event._id}
                >

                  <div
                    className={`timeline-dot ${
                      isUpcoming(event)
                        ? "upcoming"
                        : ""
                    }`}
                  >

                    <span />

                  </div>


                  <p
                    className="muted"
                    style={{
                      fontSize: 12,
                      fontWeight: 600
                    }}
                  >

                    {formatDate(
                      event.date
                    )}

                    {" · "}

                    {event.time}

                  </p>


                  <p
                    style={{
                      fontWeight: 600
                    }}
                  >

                    {event.title}

                  </p>

                </div>

              ))}

            </div>

          </>

        )}

    </AppLayout>

  );

}