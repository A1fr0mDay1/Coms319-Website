import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AppNavbar from "./Navbar";
import "../index.css"; 

const AdminPanel = () => {
  const navigate = useNavigate();
  
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const [submissions, setSubmissions] = useState([]);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    const user = storedUser ? JSON.parse(storedUser) : null;

    if (!user || user.role !== "admin") {
      setIsAuthorized(false);
      setLoading(false); 
      return; 
    }

    setIsAuthorized(true);
    fetch("http://localhost:8080/submissions")
      .then((res) => res.json())
      .then((data) => {
        setSubmissions(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setStatusMessage("Error connecting to backend.");
        setLoading(false);
      });
  }, [navigate]);

  const handleApprove = async (id) => {
    try {
      const response = await fetch(`http://localhost:8080/submissions/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        setSubmissions((prev) =>
          prev.map((sub) =>
            sub.id === id ? { ...sub, status: "approved" } : sub
          )
        );
        setStatusMessage(`Submission #${id} Approved!`);
      }
    } catch (err) {
      console.error("Error updating:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this submission?")) return;

    try {
      const response = await fetch(`http://localhost:8080/submissions/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setSubmissions((prev) => prev.filter((sub) => sub.id !== id));
        setStatusMessage(`Submission #${id} Deleted.`);
      }
    } catch (err) {
      console.error("Error deleting:", err);
    }
  };

  if (loading) {
    return (
      <div className="body-home text-white text-center pt-5">
        <h2>Loading Admin Dashboard...</h2>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="body-home">
        <div className="divbreak"></div>
        <AppNavbar />
        <main className="container mt-5 d-flex justify-content-center">
          <div className="signup-card text-center" style={{ maxWidth: "500px", borderColor: "#ff4444" }}>
            <h1 className="text-danger mb-3">⚠️ Access Denied</h1>
            <p className="text-white mb-4">
              You do not have permission to view this page. <br />
              This area is restricted to <strong>Administrators</strong> only.
            </p>
            <button className="btn btn-primary" onClick={() => navigate("/home")}>
              Return to Home
            </button>
          </div>
        </main>
      </div>
    );
  }


  return (
    <div className="body-home">
      <div className="divbreak"></div>
      <AppNavbar />

      <main className="container mt-5">
        <div className="signup-card">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="signup-title text-warning m-0">Admin Panel</h1>
            <span className="badge bg-secondary">Role: Admin</span>
          </div>

          <p className="text-white-50">
            Manage user gameplay submissions. Changes here update the Mock Backend.
          </p>
          
          {statusMessage && (
            <div className="alert alert-info alert-dismissible fade show" role="alert">
              {statusMessage}
              <button type="button" className="btn-close" onClick={() => setStatusMessage("")}></button>
            </div>
          )}

          <div className="table-responsive">
            <table className="table table-dark table-hover border border-secondary align-middle">
              <thead>
                <tr>
                  <th scope="col">User</th>
                  <th scope="col">Champion</th>
                  <th scope="col">Video Clip</th>
                  <th scope="col">Status</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {submissions.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-4">No submissions found.</td>
                  </tr>
                ) : (
                  submissions.map((sub) => (
                    <tr key={sub.id}>
                      <td className="fw-bold">{sub.username}</td>
                      <td>{sub.champion}</td>
                      <td>
                        {sub.videoLink ? (
                          <a 
                            href={sub.videoLink} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-info text-decoration-none"
                          >
                            Watch Clip ↗
                          </a>
                        ) : (
                          <span className="text-muted">No link</span>
                        )}
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            sub.status === "approved" ? "bg-success" : "bg-warning text-dark"
                          }`}
                        >
                          {sub.status.toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          {sub.status === "pending" && (
                            <button
                              className="btn btn-sm btn-success"
                              onClick={() => handleApprove(sub.id)}
                            >
                              Approve
                            </button>
                          )}
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(sub.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;