import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AppNavbar from "./Navbar";
import "./UserDashboard.css";

/**
 * User Dashboard Component
 * Displays user's gameplay submissions and quiz history
 */
export default function UserDashboard() {
  const navigate = useNavigate();

  // State
  const [currentUser, setCurrentUser] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [quizResults, setQuizResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("submissions"); // "submissions" | "quiz"

  // Check authentication and load data
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (!storedUser) {
      navigate("/login");
      return;
    }

    const user = JSON.parse(storedUser);
    setCurrentUser(user);

    loadDashboardData(user);
  }, [navigate]);

  // Load submissions and quiz results
  const loadDashboardData = async (user) => {
    setLoading(true);
    setError("");

    try {
      // Fetch all submissions and filter by username
      const submissionsRes = await fetch("http://localhost:8080/submissions");
      if (!submissionsRes.ok) throw new Error("Failed to fetch submissions");
      
      const allSubmissions = await submissionsRes.json();
      const userSubmissions = allSubmissions.filter(
        (sub) => sub.username === user.username
      );
      setSubmissions(userSubmissions);

      // Fetch quiz results
      const quizRes = await fetch(
        `http://localhost:8080/quizResults/${user.id || 0}`
      );
      if (quizRes.ok) {
        const quizData = await quizRes.json();
        setQuizResults(quizData);
      }
    } catch (err) {
      console.error("Error loading dashboard data:", err);
      setError("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  // Delete submission
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this submission?")) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:8080/submissions/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setSubmissions(submissions.filter((sub) => sub.id !== id));
      } else {
        alert("Failed to delete submission");
      }
    } catch (err) {
      console.error("Error deleting submission:", err);
      alert("Error deleting submission");
    }
  };

  // Navigate to upload page
  const handleUploadNew = () => {
    navigate("/upload");
  };

  if (loading) {
    return (
      <div className="dashboard-page">
        <AppNavbar />
        <div className="loading-container">
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Calculate stats
  const approvedCount = submissions.filter((s) => s.status === "approved").length;
  const pendingCount = submissions.filter((s) => s.status === "pending").length;
  const totalQuizzes = quizResults.length;
  const avgQuizScore = totalQuizzes > 0
    ? Math.round(
        quizResults.reduce((sum, r) => sum + (r.score / r.total) * 100, 0) / totalQuizzes
      )
    : 0;

  return (
    <div className="dashboard-page">
      <div className="divbreak"></div>
      <AppNavbar />

      <main className="container dashboard-main">
        <div className="nav-wrapper-morg">
          <nav className="navbar navbar-morg">
            <div className="container-fluid">
              <span className="navbar-brand">My Dashboard</span>
            </div>
          </nav>
        </div>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        {/* User Info Card */}
        <div className="user-info-card">
          <h1>Welcome, {currentUser?.username}!</h1>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">{submissions.length}</span>
              <span className="stat-label">Total Submissions</span>
            </div>
            <div className="stat-item">
              <span className="stat-number approved">{approvedCount}</span>
              <span className="stat-label">Approved</span>
            </div>
            <div className="stat-item">
              <span className="stat-number pending">{pendingCount}</span>
              <span className="stat-label">Pending Review</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{totalQuizzes}</span>
              <span className="stat-label">Quizzes Taken</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button
            className={`tab-button ${activeTab === "submissions" ? "active" : ""}`}
            onClick={() => setActiveTab("submissions")}
          >
            My Gameplay Clips
          </button>
          <button
            className={`tab-button ${activeTab === "quiz" ? "active" : ""}`}
            onClick={() => setActiveTab("quiz")}
          >
            Quiz History
          </button>
        </div>

        {/* Submissions Tab */}
        {activeTab === "submissions" && (
          <div className="tab-content">
            <div className="section-header">
              <h2>My Gameplay Submissions</h2>
              <button className="btn-primary" onClick={handleUploadNew}>
                + Upload New Clip
              </button>
            </div>

            {submissions.length === 0 ? (
              <div className="empty-state">
                <p>You haven't submitted any gameplay clips yet.</p>
                <button className="btn-primary" onClick={handleUploadNew}>
                  Submit Your First Clip
                </button>
              </div>
            ) : (
              <div className="submissions-grid">
                {submissions.map((submission) => (
                  <div key={submission.id} className="submission-card">
                    <div className="card-header">
                      <h3>{submission.champion}</h3>
                      <span className={`status-badge ${submission.status}`}>
                        {submission.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="card-body">
                      {submission.description && (
                        <p className="description">{submission.description}</p>
                      )}
                      
                      {submission.videoLink && (
                        <a
                          href={submission.videoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="video-link"
                        >
                          Watch Clip →
                        </a>
                      )}
                    </div>

                    <div className="card-actions">
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(submission.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Quiz History Tab */}
        {activeTab === "quiz" && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Quiz History</h2>
              {totalQuizzes > 0 && (
                <div className="avg-score">
                  Average Score: <strong>{avgQuizScore}%</strong>
                </div>
              )}
            </div>

            {quizResults.length === 0 ? (
              <div className="empty-state">
                <p>You haven't taken any quizzes yet.</p>
                <button className="btn-primary" onClick={() => navigate("/quiz")}>
                  Take Your First Quiz
                </button>
              </div>
            ) : (
              <div className="quiz-results-list">
                {quizResults.map((result, index) => {
                  const percentage = Math.round((result.score / result.total) * 100);
                  const date = new Date(result.createdAt).toLocaleDateString();
                  
                  return (
                    <div key={index} className="quiz-result-card">
                      <div className="quiz-header">
                        <div className="quiz-score">
                          <span className="score-number">{result.score}/{result.total}</span>
                          <span className="score-percentage">{percentage}%</span>
                        </div>
                        <span className="quiz-date">{date}</span>
                      </div>
                      
                      <div className="quiz-details">
                        <span className="detail-item">
                          ✓ {result.correct?.length || 0} Correct
                        </span>
                        <span className="detail-item">
                          ✗ {result.incorrect?.length || 0} Incorrect
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        <div className="divbreak"></div>
      </main>

      {/* Footer */}
      <footer className="container py-4">
        <div className="row">
          <div className="col-12 col-md text-center">
            <hr style={{ borderColor: "#c8aa6e" }} />
            <p className="d-block mb-3 text-muted">
              &copy; 2025 | NM_16 - Morgan Crane & John Hartnett
            </p>
            <p className="text-muted">SE/COM S 3190, Fall 2025</p>
          </div>
        </div>
      </footer>
    </div>
  );
}