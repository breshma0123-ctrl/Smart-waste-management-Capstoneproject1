
import React, { useState, useEffect } from "react";
import {
  getAllReports,
  updateReportStatus,
  deleteReport
} from "../service/apiService";

function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [filterStatus, setFilterStatus] = useState("All");
  const [message, setMessage] = useState("Loading reports...");

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const result = await getAllReports();
      const reportList = result.reports || [];

      setReports(reportList);
      setMessage(
        reportList.length === 0 ? "No reports available." : ""
      );
    } catch (error) {
      setMessage("Unable to load reports.");
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const result = await updateReportStatus(id, status);

      if (result.message === "Report status updated successfully") {
        setMessage("Report status updated successfully!");
        fetchReports();
      } else {
        setMessage(result.message || "Status update failed.");
      }
    } catch (error) {
      setMessage("Unable to update report status.");
    }
  };

  const handleDelete = async (id) => {
    try {
      const result = await deleteReport(id);

      if (result.message === "Report deleted successfully") {
        setMessage("Report deleted successfully!");
        fetchReports();
      } else {
        setMessage(result.message || "Delete failed.");
      }
    } catch (error) {
      setMessage("Unable to delete report.");
    }
  };

  const totalReports = reports.length;
  const reported = reports.filter((r) => r.status === "Reported").length;
  const inProgress = reports.filter((r) => r.status === "In Progress").length;
  const collected = reports.filter((r) => r.status === "Collected").length;
const filteredReports =
  filterStatus === "All"
    ? reports
    : reports.filter((r) => r.status === filterStatus);
  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>

      <div className="dashboard-cards">
        <div>
          <h3>Total Reports</h3>
          <p>{totalReports}</p>
        </div>

        <div>
          <h3>Reported</h3>
          <p>{reported}</p>
        </div>

        <div>
          <h3>In Progress</h3>
          <p>{inProgress}</p>
        </div>

        <div>
          <h3>Collected</h3>
          <p>{collected}</p>
        </div>
      </div>

      <h3>All Garbage Reports</h3>

      {message && <p>{message}</p>}
<div style={{ margin: "20px 0" }}>
  <label>Filter by Status: </label>

  <select
    value={filterStatus}
    onChange={(e) => setFilterStatus(e.target.value)}
  >
    <option value="All">All Reports</option>
    <option value="Reported">Reported</option>
    <option value="In Progress">In Progress</option>
    <option value="Collected">Collected</option>
  </select>
</div>
      {reports.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Area</th>
              <th>Landmark</th>
              <th>Description</th>
              <th>Waste Type</th>
              <th>Status</th>
              <th>Update Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredReports.map((report) => (
              <tr key={report._id}>
                <td>{report.area}</td>
                <td>{report.landmark}</td>
                <td>{report.description}</td>
                <td>{report.wasteType}</td>
                <td>{report.status}</td>

                <td>
                  <select
                    value={report.status}
                    onChange={(e) =>
                      handleStatusChange(report._id, e.target.value)
                    }
                  >
                    <option value="Reported">Reported</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Collected">Collected</option>
                  </select>
                </td>

                <td>
                  <button
                    onClick={() => handleDelete(report._id)}
                    style={{ background: "#dc2626" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminDashboard;
