import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AppNavbar from "./Navbar";
import "./GameplayUpload.css";

/**
 * Gameplay Upload Component
 * Allows users to submit gameplay video links for admin review
 */
export default function GameplayUpload() {
  const navigate = useNavigate();
  
  // Form state
  const [formData, setFormData] = useState({
    champion: "",
    videoLink: "",
    description: "",
  });

  // UI state
  const [champions, setChampions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  // Fetch champions for dropdown and check user auth
  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem("currentUser");
    if (!storedUser) {
      // Redirect to login if not authenticated
      navigate("/login");
      return;
    }

    const user = JSON.parse(storedUser);
    setCurrentUser(user);

    // Fetch champions from backend
    async function loadChampions() {
      try {
        const response = await fetch("http://localhost:8080/getChampions");
        if (!response.ok) {
          throw new Error("Failed to fetch champions");
        }
        const data = await response.json();
        setChampions(data);
      } catch (err) {
        console.error("Error loading champions:", err);
        setError("Failed to load champions. Please refresh the page.");
      }
    }

    loadChampions();
  }, [navigate]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Validate YouTube URL
  const isValidYouTubeUrl = (url) => {
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/;
    return youtubeRegex.test(url);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitSuccess(false);

    // Validation
    if (!formData.champion) {
      setError("Please select a champion");
      return;
    }

    if (!formData.videoLink) {
      setError("Please provide a video link");
      return;
    }

    if (!isValidYouTubeUrl(formData.videoLink)) {
      setError("Please provide a valid YouTube URL");
      return;
    }

    if (!formData.description.trim()) {
      setError("Please provide a description");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/submissions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: currentUser.username,
          champion: formData.champion,
          videoLink: formData.videoLink,
          description: formData.description,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: Failed to submit gameplay`);
      }

      const data = await response.json();
      console.log("Submission successful:", data);

      // Show success message
      setSubmitSuccess(true);

      // Reset form
      setFormData({
        champion: "",
        videoLink: "",
        description: "",
      });

      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);

    } catch (err) {
      console.error("Error submitting gameplay:", err);
      setError("Failed to submit gameplay. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Handle cancel
  const handleCancel = () => {
    navigate("/home");
  };

  return (
    <div className="gameplay-upload-page">
      <div className="divbreak"></div>
      <AppNavbar />

      <main className="container gameplay-upload-main">
        <div className="nav-wrapper-morg">
          <nav className="navbar navbar-morg">
            <div className="container-fluid">
              <span className="navbar-brand">Submit Gameplay</span>
            </div>
          </nav>
        </div>

        <div className="upload-card">
          <h1 className="upload-title">Upload Your Gameplay</h1>
          <p className="upload-subtitle">
            Share your best champion moments! Submit a YouTube link to your gameplay clip.
            <br />
            All submissions will be reviewed by our admin team before being displayed publicly.
          </p>

          {/* Success Message */}
          {submitSuccess && (
            <div className="alert alert-success">
              <strong>Success!</strong> Your gameplay has been submitted for review.
              Redirecting to dashboard...
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="alert alert-error">
              <strong>Error:</strong> {error}
            </div>
          )}

          {/* Upload Form */}
          <form onSubmit={handleSubmit} className="upload-form">
            {/* Champion Selection */}
            <div className="form-group">
              <label htmlFor="champion">
                Champion <span className="required">*</span>
              </label>
              <select
                id="champion"
                name="champion"
                value={formData.champion}
                onChange={handleChange}
                required
                disabled={loading}
              >
                <option value="">-- Select a Champion --</option>
                {champions.map((champ) => (
                  <option key={champ.id} value={champ.name}>
                    {champ.name}
                  </option>
                ))}
              </select>
              <small className="form-hint">Which champion is featured in your clip?</small>
            </div>

            {/* Video Link */}
            <div className="form-group">
              <label htmlFor="videoLink">
                YouTube Video Link <span className="required">*</span>
              </label>
              <input
                type="url"
                id="videoLink"
                name="videoLink"
                value={formData.videoLink}
                onChange={handleChange}
                placeholder="https://www.youtube.com/watch?v=..."
                required
                disabled={loading}
              />
              <small className="form-hint">
                Paste the full URL of your YouTube video
              </small>
            </div>

            {/* Description */}
            <div className="form-group">
              <label htmlFor="description">
                Description <span className="required">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe what happens in your clip... (e.g., 'Pentakill in ranked game', 'Perfect outplay against 3 enemies')"
                rows={4}
                required
                disabled={loading}
              />
              <small className="form-hint">
                Tell us what makes this clip special (minimum 10 characters)
              </small>
            </div>

            {/* Form Actions */}
            <div className="form-actions">
              <button
                type="button"
                className="btn-cancel"
                onClick={handleCancel}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-submit"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit for Review"}
              </button>
            </div>
          </form>

          {/* Submission Guidelines */}
          <div className="guidelines">
            <h3>Submission Guidelines</h3>
            <ul>
              <li>✓ Only YouTube links are accepted</li>
              <li>✓ Video must feature League of Legends gameplay</li>
              <li>✓ Clip should highlight the selected champion</li>
              <li>✓ Submissions are reviewed within 24-48 hours</li>
              <li>✓ Approved clips will appear in your dashboard</li>
              <li>✗ No offensive or inappropriate content</li>
            </ul>
          </div>
        </div>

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