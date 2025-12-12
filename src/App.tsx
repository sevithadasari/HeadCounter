// // @ts-nocheck
// import React from 'react';
// import {
//   Calendar,
//   CreditCard,
//   Users,
//   Bell,
//   GraduationCap,
//   Bus,
//   Vote,
//   LayoutDashboard
// } from 'lucide-react';
// import DashboardCard from './components/DashboardCard';
// import './App.css';

// const modules = [
//   {
//     id: 1,
//     title: "Time Table",
//     icon: Calendar,
//     description: "View and manage class schedules and academic calendar.",
//     color: "#38bdf8" // Sky Blue
//   },
//   {
//     id: 2,
//     title: "UPI Transactions",
//     icon: CreditCard,
//     description: "Track payments, fee status, and transaction history.",
//     color: "#4ade80" // Green
//   },
//   {
//     id: 3,
//     title: "Club & Events",
//     icon: Users,
//     description: "Join clubs, register for events, and manage activities.",
//     color: "#f472b6" // Pink
//   },
//   {
//     id: 4,
//     title: "Reminders",
//     icon: Bell,
//     description: "Set alerts for assignments, exams, and important dates.",
//     color: "#fbbf24" // Amber
//   },
//   {
//     id: 5,
//     title: "Students Count",
//     icon: GraduationCap,
//     description: "Real-time statistics on student attendance and enrollment.",
//     color: "#818cf8" // Indigo
//   },
//   {
//     id: 6,
//     title: "Bus Pass",
//     icon: Bus,
//     description: "Apply for bus passes, view routes, and track transport.",
//     color: "#f87171" // Red
//   },
//   {
//     id: 7,
//     title: "Polling",
//     icon: Vote,
//     description: "Participate in student council elections and surveys.",
//     color: "#2dd4bf" // Teal
//   }
// ];

// function App() {
//   return (
//     <div className="app-container">
//       <header className="dashboard-header">
//         <div className="logo-container">
//           <LayoutDashboard size={32} color="#38bdf8" />
//           <h1>Student Portal</h1>
//         </div>
//         <div className="user-profile">
//           <div className="avatar">S</div>
//           <span>Student View</span>
//         </div>
//       </header>

//       <main className="dashboard-grid">
//         {modules.map((module, index) => (
//           <DashboardCard
//             key={module.id}
//             {...module}
//             delay={index * 100}
//           />
//         ))}
//       </main>
//     </div>
//   );
// }

// export default App;
// @ts-nocheck

// @ts-nocheck
import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

import {
  Calendar,
  CreditCard,
  Users,
  Bell,
  GraduationCap,
  Bus,
  Vote,
  LayoutDashboard
} from 'lucide-react';

import DashboardCard from './components/DashboardCard';
import HeadCounterDashboard from './components/HeadCounterDashboard';

import './App.css';

// All module cards data
const modules = [
  {
    id: 1,
    title: "Time Table",
    icon: Calendar,
    description: "View and manage class schedules and academic calendar.",
    color: "#38bdf8"
  },
  {
    id: 2,
    title: "UPI Transactions",
    icon: CreditCard,
    description: "Track payments, fee status, and transaction history.",
    color: "#4ade80"
  },
  {
    id: 3,
    title: "Club & Events",
    icon: Users,
    description: "Join clubs, register for events, and manage activities.",
    color: "#f472b6"
  },
  {
    id: 4,
    title: "Reminders",
    icon: Bell,
    description: "Set alerts for assignments, exams, and important dates.",
    color: "#fbbf24"
  },
  {
    id: 5,
    title: "Students Count",
    icon: GraduationCap,
    description: "Real-time statistics on student attendance and enrollment.",
    color: "#818cf8"
  },
  {
    id: 6,
    title: "Bus Pass",
    icon: Bus,
    description: "Apply for bus passes, view routes, and track transport.",
    color: "#f87171"
  },
  {
    id: 7,
    title: "Polling",
    icon: Vote,
    description: "Participate in student council elections and surveys.",
    color: "#2dd4bf"
  }
];

// HOME PAGE (Main Student Portal Page)
function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="app-container">
      {/* Top Header */}
      <header className="dashboard-header">
        <div className="logo-container">
          <LayoutDashboard size={32} color="#38bdf8" />
          <h1>Student Portal</h1>
        </div>

        <div className="user-profile">
          <div className="avatar">S</div>
          <span>Student View</span>
        </div>
      </header>

      {/* Cards Grid */}
      <main className="dashboard-grid">
        {modules.map((module, index) => (
          <DashboardCard
            key={module.id}
            {...module}
            delay={index * 100}

            // 👉 Navigate only when Students Count card is clicked
            onClick={() => {
              if (module.title === "Students Count") {
                navigate("/headcounter");
              }
            }}
          />
        ))}
      </main>
    </div>
  );
}

// MAIN ROUTER
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />

        {/* 👉 Your Head Counter Project Route */}
        <Route path="/headcounter" element={<HeadCounterDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
