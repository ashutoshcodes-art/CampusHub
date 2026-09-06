import { useState } from "react";
import { Link } from "react-router-dom";

import {
    AlertTriangle,
    ArrowRight,
    Search,
    Megaphone,
    PartyPopper,
    LayoutDashboard,
    Users,
    CheckCircle2,
    Package,
    Zap,
    ChevronDown
} from "lucide-react";

import { Line } from "react-chartjs-2";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip
} from "chart.js";

import PublicNavbar from "../components/PublicNavbar";
import { ISSUE_TREND } from "../data/campusData";


ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip
);


export default function Home() {

    const [openFaq, setOpenFaq] = useState(0);


    const features = [
        {
            Icon: AlertTriangle,
            title: "Issue Reporting",
            description:
                "Flag a broken tube-light or a leaking tap — track it till it's fixed.",
            color: "blue"
        },
        {
            Icon: Search,
            title: "Lost & Found",
            description:
                "Lost your ID card? Someone on campus probably found it here.",
            color: "emerald"
        },
        {
            Icon: Megaphone,
            title: "Notice Board",
            description:
                "Every circular, exam date and holiday — one feed, no group-chat noise.",
            color: "amber"
        },
        {
            Icon: PartyPopper,
            title: "Events",
            description:
                "Hackathons, workshops and fests, with one-tap registration.",
            color: "blue"
        },
        {
            Icon: LayoutDashboard,
            title: "Student Dashboard",
            description:
                "Your whole campus life, summarised the moment you log in.",
            color: "emerald"
        }
    ];


    const testimonials = [
        {
            text:
                '"I reported a broken fan on a Monday and it was fixed by Wednesday — with updates the whole way."',
            initials: "AS",
            name: "Ananya Sharma",
            role: "3rd Year, CSE"
        },
        {
            text:
                '"Found my lost calculator within a day of posting it on Lost & Found. Didn\'t expect that."',
            initials: "RV",
            name: "Rohit Verma",
            role: "2nd Year, ECE"
        },
        {
            text:
                '"The notice board actually replaced our WhatsApp group. Everything important lives in one place now."',
            initials: "PN",
            name: "Priya Nair",
            role: "Final Year, IT"
        }
    ];


    const faqs = [
        {
            question:
                "Is CampusHub free for all students?",
            answer:
                "Yes — it's provided by the institute at no cost to every enrolled student."
        },
        {
            question:
                "Who sees my reported issues?",
            answer:
                "Only the relevant campus maintenance team and admin staff can view and act on your report."
        },
        {
            question:
                "Can I edit an issue after submitting?",
            answer:
                "You can add updates or photos any time before it's marked resolved."
        },
        {
            question:
                "How do I claim a found item?",
            answer:
                "Use the contact button on the item's card to message the finder directly through the platform."
        }
    ];


    const chartData = {
        labels: ISSUE_TREND.map(
            item => item.month
        ),

        datasets: [
            {
                data: ISSUE_TREND.map(
                    item => item.resolved
                ),

                borderColor: "#2563EB",

                backgroundColor:
                    "rgba(37,99,235,0.12)",

                fill: true,

                tension: 0.4,

                pointRadius: 0,

                borderWidth: 2
            }
        ]
    };


    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            },

            tooltip: {
                enabled: false
            }
        },

        scales: {
            x: {
                display: false
            },

            y: {
                display: false
            }
        }
    };


    return (

        <>

            <PublicNavbar />


            {/* HERO */}

            <section className="hero">

                <div
                    className="blob animate-float-slow"
                    style={{
                        width: 420,
                        height: 420,
                        top: -160,
                        left: -128
                    }}
                />

                <div
                    className="blob animate-float-slow"
                    style={{
                        width: 360,
                        height: 360,
                        top: 80,
                        right: -96
                    }}
                />


                <div className="hero-inner">


                    {/* LEFT HERO */}

                    <div className="fade-in">


                        <div className="hero-eyebrow live-dot">

                            <span className="dot-wrap">

                                <span className="dot-ping" />

                                <span className="dot-core" />

                            </span>


                            <span className="label">

                                Live across campus, right now

                            </span>

                        </div>


                        <h1 className="hero-title">

                            One Platform.

                            <br />

                            <span className="grad-text">

                                Every Campus Need.

                            </span>

                        </h1>


                        <p className="hero-desc">

                            Report an issue, find what you lost,
                            catch every notice and register for events —
                            all from a single dashboard built for your campus.

                        </p>


                        <div className="hero-cta-row">

                            <Link
                                to="/login"
                                className="btn btn-primary btn-lg"
                            >
                                <AlertTriangle size={17} />
                                Report Issue
                            </Link>


                            <Link
                                to="/login"
                                className="btn btn-outline btn-lg"
                            >
                                <ArrowRight size={17} />
                                Explore CampusHub
                            </Link>

                        </div>


                        <div className="hero-social">


                            <div className="avatar-stack">

                                <span className="mini-avatar">
                                    AS
                                </span>

                                <span className="mini-avatar">
                                    RV
                                </span>

                                <span className="mini-avatar">
                                    PN
                                </span>

                                <span className="mini-avatar">
                                    +2k
                                </span>

                            </div>


                            <p
                                className="muted"
                                style={{ fontSize: 14 }}
                            >

                                Trusted by{" "}

                                <strong
                                    style={{
                                        color: "var(--text)"
                                    }}
                                >

                                    2,500+ students

                                </strong>{" "}

                                already

                            </p>


                        </div>


                    </div>



                    {/* RIGHT HERO MOCKUP */}

                    <div className="hero-mock scale-in">


                        <div className="hero-mock-card animate-float">


                            <div className="hero-mock-topbar">


                                <div className="hero-mock-dots">

                                    <span
                                        style={{
                                            background: "#F87171"
                                        }}
                                    />

                                    <span
                                        style={{
                                            background: "#FBBF24"
                                        }}
                                    />

                                    <span
                                        style={{
                                            background: "#34D399"
                                        }}
                                    />

                                </div>


                                <div className="live-dot">

                                    <span className="dot-wrap">

                                        <span className="dot-ping" />

                                        <span className="dot-core" />

                                    </span>

                                    <span className="label">
                                        Synced
                                    </span>

                                </div>


                            </div>



                            <div className="hero-mock-stats">


                                <HeroStat
                                    Icon={Users}
                                    value="2,500+"
                                    label="Students"
                                />


                                <HeroStat
                                    Icon={AlertTriangle}
                                    value="134"
                                    label="Issues Reported"
                                />


                                <HeroStat
                                    Icon={CheckCircle2}
                                    value="120"
                                    label="Issues Resolved"
                                />


                                <HeroStat
                                    Icon={Package}
                                    value="43"
                                    label="Lost Items Returned"
                                />


                            </div>



                            <div className="hero-mock-chart">

                                <Line
                                    data={chartData}
                                    options={chartOptions}
                                />

                            </div>


                        </div>



                        <div className="hero-float-card animate-float-slow">

                            <p>

                                <CheckCircle2
                                    size={14}
                                    style={{
                                        color:
                                            "var(--emerald)"
                                    }}
                                />

                                {" "}Issue IS-239 resolved

                            </p>

                        </div>


                    </div>


                </div>


            </section>



            {/* STATS BAND */}

            <section className="stats-band">

                <div className="container">


                    <StatBlock
                        value="2,500+"
                        label="Students"
                    />


                    <StatBlock
                        value="134"
                        label="Issues Reported"
                    />


                    <StatBlock
                        value="120"
                        label="Issues Resolved"
                    />


                    <StatBlock
                        value="43"
                        label="Lost Items Returned"
                    />


                </div>

            </section>



            {/* FEATURES */}

            <section className="section">


                <div className="section-head">

                    <p className="section-eyebrow blue">

                        What's inside

                    </p>


                    <h2>

                        A system for everything on campus

                    </h2>


                </div>



                <div className="features-grid">


                    {features.map(
                        ({
                            Icon,
                            title,
                            description,
                            color
                        }) => (

                            <div
                                className="card card-tilt feature-card"
                                key={title}
                            >

                                <div
                                    className={`feature-icon ${color}`}
                                >

                                    <Icon size={20} />

                                </div>


                                <h3>
                                    {title}
                                </h3>


                                <p>
                                    {description}
                                </p>


                            </div>

                        )
                    )}


                </div>


            </section>



            {/* TESTIMONIALS */}

            <section
                className="testimonials-section section"
            >


                <div className="section-head">

                    <p className="section-eyebrow emerald">

                        Word around campus

                    </p>


                    <h2>

                        Students are already using it

                    </h2>


                </div>



                <div className="testimonials-grid">


                    {testimonials.map(
                        testimonial => (

                            <div
                                className="card testimonial-card"
                                key={testimonial.name}
                            >


                                <div className="testimonial-stars">

                                    ★★★★★

                                </div>


                                <p className="testimonial-text">

                                    {testimonial.text}

                                </p>


                                <div className="testimonial-person">


                                    <div className="testimonial-avatar">

                                        {testimonial.initials}

                                    </div>


                                    <div>

                                        <p className="testimonial-name">

                                            {testimonial.name}

                                        </p>


                                        <p className="testimonial-role">

                                            {testimonial.role}

                                        </p>

                                    </div>


                                </div>


                            </div>

                        )
                    )}


                </div>


            </section>



            {/* FAQ */}

            <section className="section container-sm">


                <h2
                    style={{
                        textAlign: "center",
                        marginBottom: 40,
                        fontSize: 30,
                        fontWeight: 800
                    }}
                >

                    Frequently asked

                </h2>



                <div className="faq-list">


                    {faqs.map(
                        (faq, index) => {

                            const isOpen =
                                openFaq === index;


                            return (

                                <div
                                    className={
                                        `card faq-item ${isOpen ? "open" : ""
                                        }`
                                    }
                                    key={faq.question}
                                >


                                    <button
                                        className="faq-question"
                                        onClick={() =>
                                            setOpenFaq(
                                                isOpen
                                                    ? null
                                                    : index
                                            )
                                        }
                                    >

                                        {faq.question}


                                        <ChevronDown
                                            className="faq-chevron"
                                            size={16}
                                        />


                                    </button>


                                    {isOpen && (

                                        <p className="faq-answer">

                                            {faq.answer}

                                        </p>

                                    )}


                                </div>

                            );

                        }
                    )}


                </div>


            </section>



            {/* FOOTER */}

            <footer className="site-footer">


                <div className="footer-grid">


                    <div>


                        <div className="footer-brand">


                            <span
                                className="logo-mark"
                                style={{
                                    width: 28,
                                    height: 28,
                                    borderRadius: 10,
                                    background:
                                        "linear-gradient(135deg,var(--blue),var(--emerald))",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "#fff"
                                }}
                            >

                                <Zap size={14} />

                            </span>


                            <span
                                className="font-display"
                                style={{
                                    fontWeight: 700
                                }}
                            >

                                CampusHub

                            </span>


                        </div>


                        <p
                            className="muted"
                            style={{
                                fontSize: 14
                            }}
                        >

                            One platform,
                            every campus need.

                        </p>


                    </div>



                    <div className="footer-col">

                        <h4>
                            Product
                        </h4>

                        <ul>

                            <li>
                                Dashboard
                            </li>

                            <li>
                                Issue Reporting
                            </li>

                            <li>
                                Lost & Found
                            </li>

                            <li>
                                Events
                            </li>

                        </ul>

                    </div>



                    <div className="footer-col">

                        <h4>
                            Resources
                        </h4>

                        <ul>

                            <li>
                                Notice Board
                            </li>

                            <li>
                                FAQ
                            </li>

                            <li>
                                Support
                            </li>

                        </ul>

                    </div>



                    <div className="footer-col">

                        <h4>
                            Institute
                        </h4>

                        <ul>

                            <li>
                                About
                            </li>

                            <li>
                                Contact
                            </li>

                            <li>
                                Privacy Policy
                            </li>

                        </ul>

                    </div>


                </div>



                <div className="footer-bottom">

                    © 2026 CampusHub.
                    Built for a smarter campus.

                </div>


            </footer>


        </>

    );

}


/* HERO STAT */

function HeroStat({
    Icon,
    value,
    label
}) {

    return (

        <div className="hero-mock-stat">

            <Icon size={16} />

            <p className="val">
                {value}
            </p>

            <p className="lbl">
                {label}
            </p>

        </div>

    );

}


/* STATS BAND */

function StatBlock({
    value,
    label
}) {

    return (

        <div className="stat-block">

            <p className="num grad-text">

                {value}

            </p>

            <p className="lbl">

                {label}

            </p>

        </div>

    );

}