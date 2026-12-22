
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMyReports } from "../service/apiService";

function UserDashboard() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    getMyReports().then((result) => {
      setReports(Array.isArray(result) ? result : result.reports || []);
    });
  }, []);

  return (
    <div className="dashboard-container">
      <h2>User Dashboard</h2>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Reports</h3>
          <h2>{reports.length}</h2>
        </div>

        <div className="card">
          <h3>Reported</h3>
          <h2>{reports.filter(r => r.status === "Reported").length}</h2>
        </div>

        <div className="card">
          <h3>In Progress</h3>
          <h2>{reports.filter(r => r.status === "In Progress").length}</h2>
        </div>

        <div className="card">
          <h3>Collected</h3>
          <h2>{reports.filter(r => r.status === "Collected").length}</h2>
        </div>
      </div>

      <div style={{ marginTop: "30px", textAlign: "center" }}>
  <Link to="/report" className="btn">
    Report Garbage
  </Link>

  {" "}

  <Link to="/my-reports" className="btn">
    View My Reports
  </Link>
</div>
    </div>
  );
}

export default UserDashboard;
