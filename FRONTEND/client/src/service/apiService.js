
const API_URL = "http://localhost:5000/api";

export const registerUser = async (userData) => {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(userData)
  });

  return response.json();
};

export const loginUser = async (userData) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(userData)
  });

  return response.json();
};

export const createReport = async (reportData) => {
  const response = await fetch(`${API_URL}/reports`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(reportData)
  });

  return response.json();
};

export const getAllReports = async () => {
  const response = await fetch(`${API_URL}/reports`);

  return response.json();
};

export const getMyReports = async () => {
  const response = await fetch(`${API_URL}/reports/my`);

  return response.json();
};

export const updateReportStatus = async (id, status) => {
  const response = await fetch(`${API_URL}/reports/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ status })
  });

  return response.json();
};

export const deleteReport = async (id) => {
  const response = await fetch(`${API_URL}/reports/${id}`, {
    method: "DELETE"
  });

  return response.json();
};
export const updateReport = async (id, reportData) => {
  const response = await fetch(`${API_URL}/reports/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(reportData)
  });

  return response.json();
};