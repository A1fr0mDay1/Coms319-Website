import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://127.0.0.1:8080";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    username: "",
    champion: "",
    password: "",
    verifyPassword: "",
  });

  const [accounts, setAccounts] = useState([]);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", text: "" });
  const [passwordsMatch, setPasswordsMatch] = useState("");

  useEffect(() => {
    fetch(`${API_BASE}/accounts`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch accounts");
        return res.json();
      })
      .then((data) => {
        setAccounts(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error("Error fetching Accounts:", err);
        setStatus({ type: "error", text: "Could not load accounts from server." });
      });
  }, []);

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    const newForm = {
      email: form.email,
      username: form.username,
      champion: form.champion,
      password: form.password,
      verifyPassword: form.verifyPassword,
    };

    newForm[name] = value;
    setForm(newForm);

    const newErrors = {
      email: errors.email,
      username: errors.username,
      champion: errors.champion,
      password: errors.password,
      verifyPassword: errors.verifyPassword,
    };

    newErrors[name] = "";
    setErrors(newErrors);
  };

  useEffect(() => {
    const { password, verifyPassword } = form;

    if (!password && !verifyPassword) {
      setPasswordsMatch("");
    } else if (password && verifyPassword && password === verifyPassword) {
      setPasswordsMatch("ok");
    } else if (verifyPassword.length > 0) {
      setPasswordsMatch("fail");
    } else {
      setPasswordsMatch("");
    }
  }, [form.password, form.verifyPassword]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errorList = {};
    const { email, username, champion, password, verifyPassword } = form;

    if (!email.trim()) {
      errorList.email = "Email is required.";
    } else if (!email.includes("@")) {
      errorList.email = "Please enter a valid email.";
    }

    if (!username.trim()) {
      errorList.username = "Username is required.";
    }

    if (!champion) {
      errorList.champion = "Please choose your favorite champion.";
    }

    if (!password) {
      errorList.password = "Password is required.";
    }

    if (!verifyPassword) {
      errorList.verifyPassword = "Please verify your password.";
    } else if (password !== verifyPassword) {
      errorList.verifyPassword = "Passwords do not match.";
    }

    accounts.forEach((u) => {
      if (u.email === email) {
        errorList.email = "That email is already taken.";
      }
      if (u.username === username) {
        errorList.username = "That username is already taken.";
      }
    });

    if (Object.keys(errorList).length > 0) {
      setErrors(errorList);
      setStatus({ type: "error", text: "Please fix errors above." });
      return;
    }

    const newAccount = {
      email,
      username,
      favoriteChampion: champion,
      password,
    };

    try {
      const url = "http://127.0.0.1:8080/auth/signup"
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newAccount),
      });

      if (!response.ok) {
        const maybeJson = await response.json();
        message = maybeJson.message || maybeJson.error || message;

        try {
          
          const maybeJson = await response.json();
          message = maybeJson.message || message;
          if (maybeJson.field) {
            setErrors((prev) => ({ ...prev, [maybeJson.field]: maybeJson.message }));
          }
        } catch {
          const text = await response.text().catch(() => "");
          if (text) message = text;
        }
        setStatus({ type: "error", text: message });
        return;
      }

      const created = await response.json();

      setAccounts((prev) => [...prev, created]);

      setStatus({ type: "success", text: "SUCCESS" });

      setForm({
        email: "",
        username: "",
        champion: "",
        password: "",
        verifyPassword: "",
      });
      setErrors({});
      setPasswordsMatch("");

      navigate("/login", { replace: true });
    } catch (err) {
      console.error("Signup POST error:", err);
      setStatus({ type: "error", text: "Network error contacting server." });
    }
  };

  const renderPwIndicator = () => {
    if (passwordsMatch === "ok") {
      return (
        <span
          className="pw-indicator pw-indicator-ok"
          aria-label="passwords match"
        >
          ✔
        </span>
      );
    }
    if (passwordsMatch === "fail") {
      return (
        <span
          className="pw-indicator pw-indicator-fail"
          aria-label="passwords do not match"
        >
          ✖
        </span>
      );
    }
    return <span className="pw-indicator" />;
  };

  return (
    <div className="signup-page bodyHome">
      <div className="divbreak" />
      <div className="lp-nav-wrapper-morg">
        <div className="navbar-morg">
          <span className="navbar-brand-morg">Champion Archive</span>
        </div>
      </div>

      <main className="signup-main container">
        <section className="signup-section">
          <div className="signup-card">
            <h1 className="signup-title">Sign Up</h1>

            <form className="signup-form" onSubmit={handleSubmit}>
              <label htmlFor="email" className="signup-label">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="signup-input"
                placeholder="Enter text"
                value={form.email}
                onChange={handleChange}
              />
              {errors.email && <div className="error-text">{errors.email}</div>}

              <label htmlFor="username" className="signup-label">
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                className="signup-input"
                placeholder="Enter text"
                value={form.username}
                onChange={handleChange}
              />
              {errors.username && (
                <div className="error-text">{errors.username}</div>
              )}

              <label htmlFor="champion" className="signup-label">
                Favorite Champion
              </label>
              <select
                id="champion"
                name="champion"
                className="signup-input signup-select"
                value={form.champion}
                onChange={handleChange}
              >
                <option value="">dropdown ↴</option>
                <option value="Sivir">Sivir</option>
                <option value="Kha'Zix">Kha'Zix</option>
                <option value="Azir">Azir</option>
                <option value="Cho'Gath">Cho'Gath</option>
                <option value="Urgot">Urgot</option>
                <option value="Nasus">Nasus</option>
              </select>
              {errors.champion && (
                <div className="error-text">{errors.champion}</div>
              )}

              <label htmlFor="password" className="signup-label">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                className="signup-input"
                placeholder="Enter password"
                value={form.password}
                onChange={handleChange}
              />
              {errors.password && (
                <div className="error-text">{errors.password}</div>
              )}

              <label htmlFor="verifyPassword" className="signup-label">
                Verify Password
              </label>
              <div className="verify-row">
                <input
                  id="verifyPassword"
                  name="verifyPassword"
                  type="password"
                  className="signup-input"
                  placeholder="Re-enter password"
                  value={form.verifyPassword}
                  onChange={handleChange}
                />
                {renderPwIndicator()}
              </div>
              {errors.verifyPassword && (
                <div className="error-text">{errors.verifyPassword}</div>
              )}

              {status.text && (
                <div
                  className={
                    status.type === "success"
                      ? "status-text success-text"
                      : "status-text error-text"
                  }
                >
                  {status.text}
                </div>
              )}

              <div className="signup-button-row">
                <button type="submit" className="signup-btn">
                  Sign up!
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Signup;
