export const ISSUES = [
  {
    id: "IS-241",
    title: "Flickering tube-light",
    category: "Electrical",
    location: "Block C · Room 204",
    status: "Pending",
    priority: "Medium",
    date: "2 Aug"
  },
  {
    id: "IS-240",
    title: "Leaking wash-basin tap",
    category: "Plumbing",
    location: "Hostel 2 · Floor 3",
    status: "In Progress",
    priority: "High",
    date: "1 Aug"
  },
  {
    id: "IS-239",
    title: "Projector not powering on",
    category: "Electronics",
    location: "Block A · Seminar Hall",
    status: "Resolved",
    priority: "High",
    date: "30 Jul"
  },
  {
    id: "IS-238",
    title: "Broken window latch",
    category: "Carpentry",
    location: "Library · 2nd Floor",
    status: "Resolved",
    priority: "Low",
    date: "28 Jul"
  },
  {
    id: "IS-237",
    title: "Wi-Fi dead zone",
    category: "Network",
    location: "Block D · Room 110",
    status: "Pending",
    priority: "Medium",
    date: "27 Jul"
  }
];

export const LOST_ITEMS = [
  {
    id: 1,
    title: "Black Wallet",
    location: "Canteen",
    date: "1 Aug",
    type: "lost",
    img: "👛"
  },
  {
    id: 2,
    title: "Casio Calculator",
    location: "Block B, Room 302",
    date: "31 Jul",
    type: "lost",
    img: "🧮"
  },
  {
    id: 3,
    title: "Blue Water Bottle",
    location: "Sports Ground",
    date: "30 Jul",
    type: "found",
    img: "🥤"
  },
  {
    id: 4,
    title: "Student ID Card - Rohan",
    location: "Library",
    date: "29 Jul",
    type: "found",
    img: "🪪"
  },
  {
    id: 5,
    title: "Wired Earphones",
    location: "Bus Stand",
    date: "28 Jul",
    type: "found",
    img: "🎧"
  },
  {
    id: 6,
    title: "Umbrella (Grey)",
    location: "Block A Entrance",
    date: "27 Jul",
    type: "lost",
    img: "☂️"
  }
];

export const NOTICES = [
  {
    id: 1,
    title: "Mid-Sem Examination Datesheet Released",
    tag: "Exams",
    pinned: true,
    date: "2 Aug",
    likes: 214,
    body: "The odd-semester mid-term datesheet for all branches is now available on the academic portal. Exams begin from 18 August."
  },
  {
    id: 2,
    title: "Diwali Break: Hostel Vacation Schedule",
    tag: "Holiday",
    pinned: true,
    date: "1 Aug",
    likes: 189,
    body: "Hostels will remain open for students staying back for project work. Mess services resume on the reopening date."
  },
  {
    id: 3,
    title: "Guest Lecture on AI in Healthcare",
    tag: "Academic",
    pinned: false,
    date: "31 Jul",
    likes: 97,
    body: "Department of CSIT invites all students to a guest lecture by an industry expert on the applications of AI in healthcare diagnostics."
  },
  {
    id: 4,
    title: "Library Timings Extended for Exam Week",
    tag: "Facility",
    pinned: false,
    date: "30 Jul",
    likes: 143,
    body: "The central library will remain open till midnight during the examination week to support student preparation."
  }
];

export const EVENTS = [
  {
    id: 1,
    title: "CodeStorm Hackathon 2026",
    type: "Hackathon",
    date: "12 Aug",
    time: "9:00 AM",
    venue: "Main Auditorium",
    upcoming: true,
    seats: 240
  },
  {
    id: 2,
    title: "Intro to Cloud Computing Workshop",
    type: "Workshop",
    date: "18 Aug",
    time: "2:00 PM",
    venue: "Block A, Lab 4",
    upcoming: true,
    seats: 60
  },
  {
    id: 3,
    title: "Design Thinking Seminar",
    type: "Seminar",
    date: "25 Aug",
    time: "11:00 AM",
    venue: "Seminar Hall",
    upcoming: true,
    seats: 120
  },
  {
    id: 4,
    title: "Annual Tech Fest - Ingenium",
    type: "Fest",
    date: "10 Jul",
    time: "All Day",
    venue: "Campus Grounds",
    upcoming: false,
    seats: 0
  }
];

export const NOTIFICATIONS = [
  {
    id: 1,
    title: "Your issue IS-240 is now In Progress",
    time: "10 min ago",
    unread: true,
    icon: "AlertTriangle"
  },
  {
    id: 2,
    title: "New notice: Mid-Sem Datesheet Released",
    time: "1 hr ago",
    unread: true,
    icon: "Megaphone"
  },
  {
    id: 3,
    title: "Someone messaged you about a found ID card",
    time: "3 hr ago",
    unread: true,
    icon: "Search"
  },
  {
    id: 4,
    title: "CodeStorm Hackathon registration confirmed",
    time: "1 day ago",
    unread: false,
    icon: "PartyPopper"
  },
  {
    id: 5,
    title: "Issue IS-239 marked Resolved",
    time: "3 days ago",
    unread: false,
    icon: "CheckCircle2"
  }
];

export const ISSUE_TREND = [
  { month: "Mar", reported: 18, resolved: 15 },
  { month: "Apr", reported: 22, resolved: 19 },
  { month: "May", reported: 15, resolved: 14 },
  { month: "Jun", reported: 27, resolved: 21 },
  { month: "Jul", reported: 30, resolved: 26 },
  { month: "Aug", reported: 22, resolved: 25 }
];

export const CATEGORY_SPLIT = [
  {
    name: "Electrical",
    value: 34,
    color: "#2563EB"
  },
  {
    name: "Plumbing",
    value: 22,
    color: "#10B981"
  },
  {
    name: "Network",
    value: 18,
    color: "#F59E0B"
  },
  {
    name: "Carpentry",
    value: 14,
    color: "#8B5CF6"
  },
  {
    name: "Other",
    value: 12,
    color: "#64748B"
  }
];