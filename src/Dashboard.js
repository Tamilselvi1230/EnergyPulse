import React, { useState } from "react";
import "./Dashboard.css";

/* ================= CHART IMPORTS ================= */
import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip
} from "chart.js";

import { Line, Bar } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip
);
/* ================================================= */

function Dashboard() {
  const [activePage, setActivePage] = useState("home");
  const [heartRate, setHeartRate] = useState(72);
  const [popup, setPopup] = useState("");
  const [actionOutput, setActionOutput] = useState("");

  const [devices, setDevices] = useState({
    light: true,
    app: true,
    ac: true
  });

  /* ================= POPUP FUNCTION ================= */
  const showPopup = (msg) => {
    setPopup(msg);
    setTimeout(() => setPopup(""), 4000);
  };

  /* ================= HEART RATE UPDATE ================= */
  const updateHeartRate = () => {
    const input = document.getElementById("newHeartRate").value;
    const newRate = parseInt(input);

    if (isNaN(newRate) || newRate <= 0) {
      showPopup("⚠️ Please enter a valid heart rate");
      return;
    }

    setHeartRate(newRate);

    if (newRate > 100) {
      setActionOutput("⚠️ High stress detected!");
      setDevices({ light: false, app: true, ac: true });
      showPopup("🚨 Abnormal Heartbeat! Relaxation mode activated");
    } else if (newRate < 60) {
      setActionOutput("💤 Low heart rate detected");
      setDevices({ light: true, app: true, ac: false });
      showPopup("💙 Low Heartbeat! Comfort cooling enabled");
    } else {
      setActionOutput("✅ Normal heart rate");
      setDevices({ light: true, app: true, ac: true });
      showPopup("💚 Normal Heartbeat! Systems stable");
    }
  };

  /* ================= SIMULATION ================= */
  const simulateDeviceAutomation = () => {
    const condition = document
      .getElementById("conditions")
      .value.toLowerCase();

    if (condition.includes("stress")) {
      setDevices({ light: false, app: true, ac: true });
      showPopup("⚠️ Stress detected — Lights dimmed for calm");
    } else if (condition.includes("sleep")) {
      setDevices({ light: true, app: true, ac: false });
      showPopup("😴 Sleep Mode Activated — Cooling optimized");
    } else {
      setDevices({ light: true, app: true, ac: true });
      showPopup("✅ Normal Condition — Energy saving mode ON");
    }
  };

  /* ================= HEART RATE CHART ================= */
  const chartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Heart Rate Trend",
        data: [72, 75, 70, 80, 76, 85, heartRate],
        borderColor: "#2ecc71",
        backgroundColor: "rgba(46,204,113,0.2)",
        tension: 0.4,
        fill: true
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: true } }
  };

  /* ================= ENERGY BAR CHART ================= */
  const energyData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Energy Consumed (kWh)",
        data: [12, 10, 15, 11, 9, 14, 13],
        backgroundColor: "#2ECC71"
      }
    ]
  };

  const energyOptions = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#BDC3C7"
        }
      }
    }
  };

  /* ================= JSX ================= */
  return (
    <div>

      {/* POPUP */}
      {popup && <div className="popup">{popup}</div>}

      {/* NAVBAR */}
      <nav>
        <ul>
          <li>
            <a
              className={`nav-link ${activePage === "home" ? "active" : ""}`}
              onClick={() => setActivePage("home")}
            >
              Home
            </a>
          </li>

          <li>
            <a
              className={`nav-link ${activePage === "services" ? "active" : ""}`}
              onClick={() => setActivePage("services")}
            >
              Services
            </a>
          </li>

          <li>
            <a
              className={`nav-link ${activePage === "metrics" ? "active" : ""}`}
              onClick={() => setActivePage("metrics")}
            >
              My Metrics
            </a>
          </li>
        </ul>
      </nav>

      <main>
        <div className="container">

          {/* ================= HOME PAGE ================= */}
          {activePage === "home" && (
            <div className="page active">
              <div className="hero">
                <h1>EnergyPulse</h1>
                <p className="quote">
                  "Optimize your energy, optimize your life. Every action counts toward a sustainable and healthy future."
                </p>
              </div>

              <div className="grid-3">
                <div className="metric-card">
                  <span className="metric-value">8,547</span>
                  <span className="metric-label">Steps Today</span>
                </div>

                <div className="metric-card">
                  <span className="metric-value">{heartRate}</span>
                  <span className="metric-label">Heart Rate (BPM)</span>
                  <input id="newHeartRate" type="number" placeholder="Enter new rate"/>
                  <button className="btn" onClick={updateHeartRate}>
                    Update
                  </button>
                </div>

                <div className="metric-card">
                  <span className="metric-value">₹2,340</span>
                  <span className="metric-label">Energy Saved</span>
                </div>
              </div>

              <div className="output">{actionOutput}</div>
            </div>
          )}

          {/* ================= SERVICES PAGE ================= */}
          {activePage === "services" && (
            <div className="page active">

              <div className="card">
                <h2>Medical Condition Simulation</h2>
                <textarea
                  id="conditions"
                  placeholder="Example: Sleep, Stress, Normal"
                />
                <button className="btn" onClick={simulateDeviceAutomation}>
                  Run Simulation
                </button>
              </div>

              <div className="card">
                <h2>Connected Devices</h2>

                <div className="device-item">
                  <div className="device-status">
                    <span>Living Room Lights</span>
                    <span className={`status-indicator ${!devices.light ? "offline" : ""}`} />
                  </div>
                </div>

                <div className="device-item">
                  <div className="device-status">
                    <span>Kitchen Appliances</span>
                    <span className={`status-indicator ${!devices.app ? "offline" : ""}`} />
                  </div>
                </div>

                <div className="device-item">
                  <div className="device-status">
                    <span>Bedroom AC</span>
                    <span className={`status-indicator ${!devices.ac ? "offline" : ""}`} />
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ================= METRICS PAGE ================= */}
          {activePage === "metrics" && (
            <div className="page active">

              <div className="card">
                <h2>Weekly Heart Rate Trend</h2>
                <div style={{ height: "350px" }}>
                  <Line data={chartData} options={chartOptions} />
                </div>
              </div>

              <div className="card" style={{ marginTop: "20px" }}>
                <h2>Weekly Energy Consumption</h2>
                <div style={{ height: "350px" }}>
                  <Bar data={energyData} options={energyOptions} />
                </div>
              </div>

            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default Dashboard;