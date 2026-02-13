import { useEffect, useMemo, useState } from "react";
import AppNavbar from "./Navbar";
import "./Champions1.css";

/**
 * Helper function to safely wrap array indices
 * Ensures index stays within bounds [0, n-1]
 */
function clampIndex(i, n) {
  if (n <= 0) return 0;
  return ((i % n) + n) % n;
}

/**
 * Reusable component for displaying a single champion's information
 * Handles image carousel, info buttons, and gameplay links
 */
function ChampionPanel({
  idPrefix,
  images,
  imageLabels,
  description,
  info,
  youtubeUrl,
  youtubeText,
}) {
  // State for current art index in the carousel
  const [artIdx, setArtIdx] = useState(0);
  // State for which info button is active (rework, ability, stats, moments)
  const [activeType, setActiveType] = useState(null);

  // Memoized current image data to avoid recalculation
  const current = useMemo(() => {
    const idx = clampIndex(artIdx, images.length);
    return { 
      src: images[idx], 
      label: imageLabels[idx] ?? "Champion artwork" 
    };
  }, [artIdx, images, imageLabels]);

  // Memoized info text based on selected button
  const infoText = useMemo(() => {
    if (!activeType) return "Select a category below to see more details about this champion.";
    return info?.[activeType] ?? "No information available for this category yet.";
  }, [activeType, info]);

  // Navigation functions for image carousel
  const prevArt = () => setArtIdx((i) => clampIndex(i - 1, images.length));
  const nextArt = () => setArtIdx((i) => clampIndex(i + 1, images.length));
  
  // Reset state when champion changes
  useEffect(() => {
    setArtIdx(0);
    setActiveType(null);
  }, [idPrefix]);

  return (
    <section className="champion-section">
      <div className="divbreak"></div>
      <div className="champion-container">
        {/* Left column: Image carousel and description */}
        <div className="champcont-leftcol">
          <div className="champion-art">
            {/* Navigation buttons positioned above image */}
            <div className="art-navigation">
              <button
                className="arrow-btn arrow-left"
                type="button"
                aria-label="Previous artwork"
                onClick={prevArt}
              >
                &lt;
              </button>
              
              <button
                className="arrow-btn arrow-right"
                type="button"
                aria-label="Next artwork"
                onClick={nextArt}
              >
                &gt;
              </button>
            </div>

            {/* Image caption */}
            <div className="art-caption">
              {current.label}
            </div>

            {/* Main image display */}
            <div className="artImage" id={`${idPrefix}-slider`}>
              <img
                src={current.src}
                alt={current.label}
              />
            </div>
          </div>

          {/* Champion description box */}
          <div className="champion-description">
            {description}
          </div>
        </div>

        {/* Right column: Info box, buttons, and gameplay link */}
        <div className="champcont-rightcol">
          <div className="info-box" id={`info-box-${idPrefix}`}>
            {infoText}
          </div>

          {/* Info category buttons */}
          <div className="info-buttons">
            <button type="button" onClick={() => setActiveType("rework")}>
              Rework History
            </button>
            <button type="button" onClick={() => setActiveType("ability")}>
              Ability History
            </button>
            <button type="button" onClick={() => setActiveType("stats")}>
              Stat Changes
            </button>
            <button type="button" onClick={() => setActiveType("moments")}>
              Legendary Moments
            </button>
          </div>

          {/* Gameplay video link */}
          <div className="gameplay-link">
            <a href={youtubeUrl} target="_blank" rel="noreferrer">
              {youtubeText}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Main Champions1 component
 * Displays Void champions: Kha'Zix and Cho'Gath
 */
export default function Champions1() {
  const [champions, setChampions] = useState(null);
  const [error, setError] = useState("");

  // Fetch champions from backend
  useEffect(() => {
    let alive = true;

    async function loadChampions() {
      try {
        setError("");
        const response = await fetch("http://localhost:8080/getChampions");
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: Failed to fetch champions`);
        }
        
        const data = await response.json();
        
        if (!alive) return;
        
        setChampions(data);
      } catch (err) {
        if (!alive) return;
        console.error("Error loading champions:", err);
        setError("Failed to load champions from the backend. Please try again later.");
        setChampions([]);
      }
    }

    loadChampions();
    
    return () => {
      alive = false;
    };
  }, []);

  const byKey = useMemo(() => {
    const map = {};
    (champions ?? []).forEach((champion) => {
      if (champion?.key) {
        map[champion.key] = champion;
      }
    });
    return map;
  }, [champions]);

  // Get champion documents from the map
  const khazixDoc = byKey["khazix"];
  const chogathDoc = byKey["chogath"];

  // Process Kha'Zix data for display
  const khazix = useMemo(() => {
    if (!khazixDoc) return null;
    return {
      images: (khazixDoc.images ?? []).map((img) => img.url),
      labels: (khazixDoc.images ?? []).map((img) => img.label),
      description: khazixDoc.description ?? "",
      info: khazixDoc.info ?? {},
      youtubeUrl: khazixDoc.youtubeUrl ?? "#",
      youtubeText: khazixDoc.youtubeText ?? "Kha'Zix: Champion Spotlight",
    };
  }, [khazixDoc]);

  // Process Cho'Gath data for display
  const chogath = useMemo(() => {
    if (!chogathDoc) return null;
    return {
      images: (chogathDoc.images ?? []).map((img) => img.url),
      labels: (chogathDoc.images ?? []).map((img) => img.label),
      description: chogathDoc.description ?? "",
      info: chogathDoc.info ?? {},
      youtubeUrl: chogathDoc.youtubeUrl ?? "#",
      youtubeText: chogathDoc.youtubeText ?? "Cho'Gath: Champion Spotlight",
    };
  }, [chogathDoc]);

  const loading = champions === null;

  return (
    <div className="champions1-page">
      <div className="divbreak"></div>
      <AppNavbar />

      <main className="container champions1-main">
        <div className="nav-wrapper-morg">
          <nav className="navbar navbar-morg">
            <div className="container-fluid">
              <span className="navbar-brand">Void Champions</span>
            </div>
          </nav>
        </div>

        {/* Loading state */}
        {loading && (
          <p style={{ color: "#e0bbee", textAlign: "center", fontSize: "1.2rem" }}>
            Loading champions...
          </p>
        )}

        {/* Error state */}
        {!loading && error && (
          <p style={{ color: "#e0bbee", textAlign: "center", fontSize: "1.2rem" }}>
            {error}
          </p>
        )}

        {/* Kha'Zix Panel */}
        {!loading && !error && khazix && (
          <ChampionPanel
            idPrefix="khazix"
            images={khazix.images}
            imageLabels={khazix.labels}
            description={khazix.description}
            info={khazix.info}
            youtubeUrl={khazix.youtubeUrl}
            youtubeText={khazix.youtubeText}
          />
        )}

        {/* Cho'Gath Panel */}
        {!loading && !error && chogath && (
          <ChampionPanel
            idPrefix="chogath"
            images={chogath.images}
            imageLabels={chogath.labels}
            description={chogath.description}
            info={chogath.info}
            youtubeUrl={chogath.youtubeUrl}
            youtubeText={chogath.youtubeText}
          />
        )}

        <div className="divbreak"></div>
      </main>

      {/* Footer */}
      <footer className="container py-4">
        <div className="row">
          <div className="col-12 col-md text-center">
            <hr style={{ borderColor: "#9d85d2" }} />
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