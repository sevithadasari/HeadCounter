import React from "react";

const Dashboard = () => {
  return (
    <div style={{ display: "flex", height: "100vh", background: "#f4f6f9" }}>
      {/* Sidebar */}
      <div
        style={{
          width: "240px",
          background: "#1e1e2f",
          color: "white",
          padding: "20px",
        }}
      >
        <h2 style={{ color: "#fff" }}>Head Counter</h2>
        <hr style={{ borderColor: "#555" }} />

        <div style={{ marginTop: "20px" }}>
          <p style={{ cursor: "pointer", margin: "15px 0" }}>Dashboard</p>
          <p style={{ cursor: "pointer", margin: "15px 0" }}>Upload Image</p>
          <p style={{ cursor: "pointer", margin: "15px 0" }}>Statistics</p>
        </div>
      </div>

      {/* Main Dashboard */}
      <div style={{ flex: 1, padding: "30px" }}>
        {/* Top Bar */}
        <div
          style={{
            background: "white",
            padding: "15px 20px",
            borderRadius: "8px",
            marginBottom: "20px",
            fontSize: "20px",
            fontWeight: "bold",
          }}
        >
          Dashboard
        </div>

        {/* Cards Section */}
        <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
          <div
            style={{
              flex: 1,
              background: "white",
              padding: "25px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>Total Images</h3>
            <p style={{ fontSize: "28px", fontWeight: "bold" }}>0</p>
          </div>

          <div
            style={{
              flex: 1,
              background: "white",
              padding: "25px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>Last Count</h3>
            <p style={{ fontSize: "28px", fontWeight: "bold" }}>0</p>
          </div>

          <div
            style={{
              flex: 1,
              background: "white",
              padding: "25px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>Average Count</h3>
            <p style={{ fontSize: "28px", fontWeight: "bold" }}>0</p>
          </div>
        </div>

        {/* Graph Section */}
        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "10px",
            height: "300px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ marginBottom: "15px" }}>Student Count Graph</h3>
          <div
            style={{
              width: "100%",
              height: "200px",
              border: "2px dashed #bbb",
              borderRadius: "10px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#777",
            }}
          >
            Graph Will Display Here
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
