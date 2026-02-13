import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  const [champions, setChampions] = useState([]);
  const [champPick, setChampPick] = useState("");

  const simplifiedPaths = ["/", "/login", "/signup"];
  const isSimplified = simplifiedPaths.includes(location.pathname);

  useEffect(() => {
    const raw = localStorage.getItem("currentUser");
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        setUser(null);
      }
    }
  }, []);

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        const res = await fetch("http://localhost:8080/getChampions");
        if (!res.ok) return;
        const data = await res.json();
        if (!alive) return;
        setChampions(Array.isArray(data) ? data : []);
      } catch {
        if (!alive) return;
        setChampions([]);
      }
    }

    if (!isSimplified) load();

    return () => {
      alive = false;
    };
  }, [isSimplified]);

  const championOptions = useMemo(() => {
    return [...champions]
      .filter((c) => c && c.key && c.name)
      .sort((a, b) => String(a.name).localeCompare(String(b.name)));
  }, [champions]);

  const handleChampionJump = async (e) => {
    const key = e.target.value;
    setChampPick(key);
    if (!key) return;

    try {
      const res = await fetch(
        `http://localhost:8080/championKey/${encodeURIComponent(key)}`
      );
      if (!res.ok) throw new Error("bad response");
      const champ = await res.json();

      const routeByPage = {
        Champions1: "/champions1",
        Champions2: "/champions2",
        Champions3: "/champions3",
      };

      const dest = routeByPage[champ?.page] || "/home";
      navigate(dest);
      setChampPick("");
    } catch {
      setChampPick("");
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="lp-nav-wrapper-morg">
      <div className="navbar navbar-expand-md navbar-morg mb-4">
        <div className="container-fluid">
          <Link className="navbar-brand" to={user ? "/home" : "/"}>
            Champion Archive
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarCollapse"
          >
            <span
              className="navbar-toggler-icon"
              style={{ backgroundColor: "#c8aa6e" }}
            ></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarCollapse">
            {!isSimplified && (
              <ul className="navbar-nav me-auto mb-2 mb-md-0 align-items-md-center">
                <li className="nav-item">
                  <Link className="nav-link active" to="/home">
                    Home
                  </Link>
                </li>
                {/* <li className="nav-item">
                  <Link className="nav-link" to="/champions1">
                    Champions 1
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/champions2">
                    Champions 2
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/champions3">
                    Champions 3
                  </Link>
                </li> */}
                <li className="nav-item">
                  <Link className="nav-link" to="/authors">
                    Authors
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/faq">
                    FAQ
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/quiz">
                    Quiz
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/upload">
                    Upload
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard">
                    Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/signup">
                    Signup
                  </Link>
                </li>

                <li className="nav-item ms-md-3 mt-2 mt-md-0">
                  <select
                    className="champion-jump"
                    value={champPick}
                    onChange={handleChampionJump}
                  >
                    <option value="">Jump to champion...</option>
                    {championOptions.map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </li>
              </ul>
            )}

            <ul className="navbar-nav ms-auto align-items-center">
              {user?.username ? (
                <>
                  {user?.role === "admin" && (
                    <li className="nav-item">
                      <Link className="nav-link text-danger fw-bold" to="/admin">
                        Admin Panel
                      </Link>
                    </li>
                  )}
                  <li className="nav-item ms-3">
                    <span className="nav-link" style={{ color: "#c8aa6e" }}>
                      Signed in as <strong>{user.username}</strong>
                    </span>
                  </li>

                  <li className="nav-item ms-2">
                    <button
                      className="btn btn-outline-primary btn-sm"
                      type="button"
                      onClick={handleSignOut}
                    >
                      Sign Out
                    </button>
                  </li>
                </>
              ) : (
                <li className="nav-item">
                  <Link className="btn btn-outline-primary" to="/login">
                    Log In
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
