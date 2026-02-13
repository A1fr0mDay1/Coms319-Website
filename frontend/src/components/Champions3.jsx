import { useEffect, useMemo, useState } from "react";
import AppNavbar from "./Navbar";
import "./Champions3.css";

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
  const [activeType, setActiveType] = useState(null);

  const current = useMemo(() => {
    const idx = clampIndex(artIdx, images.length);
    return { 
      src: images[idx], 
      label: imageLabels[idx] ?? "Champion artwork" 
    };
  }, [artIdx, images, imageLabels]);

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
          {/* Dynamic info display box */}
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
 * Selection screen component
 * Displays both champions as clickable cards
 */
function SelectionScreen({ champions, onSelectChampion }) {
  return (
    <div id="selection-screen">
      <h1 className="page-title">Choose a Champion</h1>
      <div className="row">
        <div className="col-md-6">
          <div 
            className="champion-chooser" 
            onClick={() => onSelectChampion("nasus")}
            onKeyDown={(e) => e.key === "Enter" && onSelectChampion("nasus")}
            tabIndex={0}
            role="button"
            aria-label="Select Nasus"
          >
            <img 
              src={champions.nasus?.images[0] || "/champions/nasus_splash.jpg"} 
              alt="Select Nasus" 
            />
            <h2>Nasus</h2>
          </div>
        </div>
        <div className="col-md-6">
          <div 
            className="champion-chooser"
            onClick={() => onSelectChampion("azir")}
            onKeyDown={(e) => e.key === "Enter" && onSelectChampion("azir")}
            tabIndex={0}
            role="button"
            aria-label="Select Azir"
          >
            <img 
              src={champions.azir?.images[1] || "/champions/Azir_rework_splash.jpg"} 
              alt="Select Azir" 
            />
            <h2>Azir</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Main Champions3 component
 * Displays Shurima champions: Nasus and Azir
 * Features a selection screen before showing champion details
 */
export default function Champions3() {
  const [champions, setChampions] = useState(null);
  const [error, setError] = useState("");
  const [selectedChampion, setSelectedChampion] = useState(null);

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
  const nasusDoc = byKey["nasus"];
  const azirDoc = byKey["azir"];

  // Process Nasus data for display
  const nasus = useMemo(() => {
    if (!nasusDoc) return null;
    return {
      images: (nasusDoc.images ?? []).map((img) => img.url),
      labels: (nasusDoc.images ?? []).map((img) => img.label),
      description: nasusDoc.description ?? "",
      info: nasusDoc.info ?? {},
      youtubeUrl: nasusDoc.youtubeUrl ?? "#",
      youtubeText: nasusDoc.youtubeText ?? "Nasus: Champion Spotlight",
    };
  }, [nasusDoc]);

  // Process Azir data for display
  const azir = useMemo(() => {
    if (!azirDoc) return null;
    return {
      images: (azirDoc.images ?? []).map((img) => img.url),
      labels: (azirDoc.images ?? []).map((img) => img.label),
      description: azirDoc.description ?? "",
      info: azirDoc.info ?? {},
      youtubeUrl: azirDoc.youtubeUrl ?? "#",
      youtubeText: azirDoc.youtubeText ?? "Azir: Champion Spotlight",
    };
  }, [azirDoc]);

  const loading = champions === null;

  // Handler for champion selection
  const handleSelectChampion = (championKey) => {
    setSelectedChampion(championKey);
  };

  // Handler for back button
  const handleBackToSelection = () => {
    setSelectedChampion(null);
  };

  return (
    <div className="champions3-page shurima-theme">
      <div className="divbreak"></div>
      <AppNavbar />

      <main className="container champions3-main">
        <div className="nav-wrapper-morg">
          <nav className="navbar navbar-morg">
            <div className="container-fluid">
              <span className="navbar-brand">Shurima Champions</span>
            </div>
          </nav>
        </div>

        {/* Loading state */}
        {loading && (
          <p style={{ color: "#f0e6d2", textAlign: "center", fontSize: "1.2rem" }}>
            Loading champions...
          </p>
        )}

        {/* Error state */}
        {!loading && error && (
          <p style={{ color: "#f0e6d2", textAlign: "center", fontSize: "1.2rem" }}>
            {error}
          </p>
        )}

        {/* Selection Screen - shown when no champion is selected */}
        {!loading && !error && !selectedChampion && nasus && azir && (
          <SelectionScreen 
            champions={{ nasus, azir }}
            onSelectChampion={handleSelectChampion}
          />
        )}

        {/* Details Screen - shown when a champion is selected */}
        {!loading && !error && selectedChampion && (
          <div id="details-screen">
            <button 
              className="back-button"
              onClick={handleBackToSelection}
              type="button"
            >
              ← Back to Selection
            </button>

            {/* Nasus Panel */}
            {selectedChampion === "nasus" && nasus && (
              <ChampionPanel
                idPrefix="nasus"
                images={nasus.images}
                imageLabels={nasus.labels}
                description={nasus.description}
                info={nasus.info}
                youtubeUrl={nasus.youtubeUrl}
                youtubeText={nasus.youtubeText}
              />
            )}

            {/* Azir Panel */}
            {selectedChampion === "azir" && azir && (
              <ChampionPanel
                idPrefix="azir"
                images={azir.images}
                imageLabels={azir.labels}
                description={azir.description}
                info={azir.info}
                youtubeUrl={azir.youtubeUrl}
                youtubeText={azir.youtubeText}
              />
            )}
          </div>
        )}

        <div className="divbreak"></div>
      </main>

      {/* Footer */}
      <footer className="container py-4">
        <div className="row">
          <div className="col-12 col-md text-center">
            <hr style={{ borderColor: "#c89b3c" }} />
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