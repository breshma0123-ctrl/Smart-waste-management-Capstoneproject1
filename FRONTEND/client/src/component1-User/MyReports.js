
import React, { useState, useEffect } from "react";
import {
  getMyReports,
  updateReport,
  deleteReport
} from "../service/apiService";

function MyReports() {
  const [reports, setReports] = useState([]);
  const [message, setMessage] = useState("Loading reports...");
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const fetchReports = async () => {
    try {
      const result = await getMyReports();
      const reportList = Array.isArray(result)
        ? result
        : result.reports || [];

      setReports(reportList);
      setMessage(reportList.length === 0 ? "No reports found." : "");
    } catch (error) {
      setMessage("Unable to load reports.");
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleEdit = (report) => {
    setEditingId(report._id);
    setEditData({
      area: report.area,
      landmark: report.landmark,
      description: report.description,
      wasteType: report.wasteType
    });
  };

  const handleSaveEdit = async (id) => {
    const result = await updateReport(id, editData);

    if (result.message === "Report updated successfully") {
      setMessage("Report updated successfully!");
      setEditingId(null);
      fetchReports();
    } else {
      setMessage(result.message || "Unable to update report.");
    }
  };

  const handleDelete = async (id) => {
    const result = await deleteReport(id);

    if (result.message === "Report deleted successfully") {
      setMessage("Report deleted successfully!");
      fetchReports();
    } else {
      setMessage(result.message || "Unable to delete report.");
    }
  };

  return (
    <div className="reports-container">
      <h2>My Garbage Reports</h2>

      {message && <p>{message}</p>}

      {reports.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Area</th>
              <th>Landmark</th>
              <th>Waste Type</th>
              <th>Description</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((report) => (
              <tr key={report._id}>
                {editingId === report._id ? (
                  <>
                    <td>
                      <input
                        value={editData.area}
                        onChange={(e) =>
                          setEditData({ ...editData, area: e.target.value })
                        }
                      />
                    </td>

                    <td>
                      <input
                        value={editData.landmark}
                        onChange={(e) =>
                          setEditData({ ...editData, landmark: e.target.value })
                        }
                      />
                    </td>

                    <td>
                      <select
                        value={editData.wasteType}
                        onChange={(e) =>
                          setEditData({ ...editData, wasteType: e.target.value })
                        }
                      >
                        <option value="Household">Household</option>
                        <option value="Plastic">Plastic</option>
                        <option value="Construction">Construction</option>
                        <option value="Other">Other</option>
                      </select>
                    </td>

                    <td>
                      <input
                        value={editData.description}
                        onChange={(e) =>
                          setEditData({
                            ...editData,
                            description: e.target.value
                          })
                        }
                      />
                    </td>

                    <td>{report.status}</td>

                    <td>
                      <button onClick={() => handleSaveEdit(report._id)}>
                        Save
                      </button>
                      <button onClick={() => setEditingId(null)}>
                        Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{report.area}</td>
                    <td>{report.landmark}</td>
                    <td>{report.wasteType}</td>
                    <td>{report.description}</td>
                    <td>{report.status}</td>

                    <td>
                      {report.status === "Reported" && (
                        <>
                          <button onClick={() => handleEdit(report)}>
                            Edit
                          </button>

                          <button onClick={() => handleDelete(report._id)}>
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default MyReports;
