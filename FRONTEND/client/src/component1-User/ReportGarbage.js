
import React, { useState } from "react";
import { createReport } from "../service/apiService";

function ReportGarbage() {
  const [area, setArea] = useState("");
  const [landmark, setLandmark] = useState("");
  const [description, setDescription] = useState("");
  const [wasteType, setWasteType] = useState("Household");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Submitting report...");

    try {
      const result = await createReport({
        area,
        landmark,
        description,
        wasteType
      });

      if (result.message === "Report created successfully") {
        setMessage("Garbage report submitted successfully!");

        setArea("");
        setLandmark("");
        setDescription("");
        setWasteType("Household");
      } else {
        setMessage(result.message || "Report submission failed");
      }
    } catch (error) {
      setMessage("Cannot connect to backend.");
    }
  };

  return (
    <div className="report-container">
      <h2>Report Garbage Issue</h2>

      <form onSubmit={handleSubmit}>
        <label>Area</label>
        <input
          type="text"
          placeholder="Enter area"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          required
        />

        <label>Landmark</label>
        <input
          type="text"
          placeholder="Enter landmark"
          value={landmark}
          onChange={(e) => setLandmark(e.target.value)}
          required
        />

        <label>Description</label>
        <textarea
          placeholder="Describe garbage issue"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          minLength="10"
          required
        />

        <label>Waste Type</label>
        <select
          value={wasteType}
          onChange={(e) => setWasteType(e.target.value)}
        >
          <option value="Household">Household</option>
          <option value="Plastic">Plastic</option>
          <option value="Construction">Construction</option>
          <option value="Other">Other</option>
        </select>

        <button type="submit">Submit Report</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default ReportGarbage;
