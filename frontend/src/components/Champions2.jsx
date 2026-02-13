import { useEffect, useMemo, useState } from "react";
import AppNavbar from "../components/Navbar";
import "./Champions2.css";

function clampIndex(i, n) {
  if (n <= 0) return 0;
  return ((i % n) + n) % n;
}

function ChampionPanel({
  idPrefix,
  images,
  imageLabels,
  description,
  info,
  youtubeUrl,
  youtubeText,
}) {
  const [artIdx, setArtIdx] = useState(0);
  const [activeType, setActiveType] = useState(null);

  const current = useMemo(() => {
    const idx = clampIndex(artIdx, images.length);
    return { src: images[idx], label: imageLabels[idx] ?? "Champion artwork" };
  }, [artIdx, images, imageLabels]);

  const infoText = useMemo(() => {
    if (!activeType) return "Select a category below to see more details.";
    return info?.[activeType] ?? "No info available for this category yet.";
  }, [activeType, info]);

  const prevArt = () => setArtIdx((i) => clampIndex(i - 1, images.length));
  const nextArt = () => setArtIdx((i) => clampIndex(i + 1, images.length));
  
  useEffect(() => {
    setArtIdx(0);
    setActiveType(null);
  }, [idPrefix]);

  return (
    <section className="champion-section">
      <div className="divbreak"></div>
      <div className="champion-container">
        <div className="champcont-leftcol">
          <div className="champion-art">
            <button
              className="arrow-btn arrow-left"
              type="button"
              aria-label="Previous art"
              onClick={prevArt}
            >
              &lt;
            </button>

            <div className="artImage" id={`${idPrefix}Slider`}>
              <img
                src={current.src}
                alt={current.label}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <button
              className="arrow-btn arrow-right"
              type="button"
              aria-label="Next art"
              onClick={nextArt}
            >
              &gt;
            </button>
          </div>

          <div className="champion-description">
            <p style={{ display: "inline" }}>
              <strong>Image:&nbsp;</strong>
            </p>
            <p id={`${idPrefix}SliderText`} style={{ display: "inline" }}>
              {current.label}
            </p>

            <p>
              <strong>Description:&nbsp;</strong>
              {description}
            </p>
          </div>
        </div>

        <div className="champcont-rightcol">
          <div className="info-box" id={`info-box-${idPrefix}`}>
            {infoText}
          </div>

          <div className={idPrefix === "urgot" ? "info-buttons1" : "info-buttons2"}>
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

          <div className="gameplay-link">
            <p>
              <a href={youtubeUrl} target="_blank" rel="noreferrer">
                {youtubeText}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Champions2() {
  const [champions, setChampions] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        setError("");
        const res = await fetch("http://localhost:8080/getChampions");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!alive) return;
        setChampions(data);
      } catch (e) {
        if (!alive) return;
        setError("Failed to load champions from backend.");
        setChampions([]);
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, []);

  const byKey = useMemo(() => {
    const map = {};
    (champions ?? []).forEach((c) => {
      if (c?.key) map[c.key] = c;
    });
    return map;
  }, [champions]);

  const urgotDoc = byKey.urgot;
  const sivirDoc = byKey.sivir;

  const urgot = useMemo(() => {
    if (!urgotDoc) return null;
    return {
      images: (urgotDoc.images ?? []).map((x) => x.url),
      labels: (urgotDoc.images ?? []).map((x) => x.label),
      description: urgotDoc.description ?? "",
      info: urgotDoc.info ?? {},
      youtubeUrl: urgotDoc.youtubeUrl ?? "#",
      youtubeText: urgotDoc.youtubeText ?? "",
    };
  }, [urgotDoc]);

  const sivir = useMemo(() => {
    if (!sivirDoc) return null;
    return {
      images: (sivirDoc.images ?? []).map((x) => x.url),
      labels: (sivirDoc.images ?? []).map((x) => x.label),
      description: sivirDoc.description ?? "",
      info: sivirDoc.info ?? {},
      youtubeUrl: sivirDoc.youtubeUrl ?? "#",
      youtubeText: sivirDoc.youtubeText ?? "",
    };
  }, [sivirDoc]);

  const loading = champions === null;

  return (
    <div className="champions2-page body-home">
      <div className="divbreak"></div>
      <AppNavbar />

      <main className="container champions2-main">
        {loading && <p style={{ color: "white" }}>Loading...</p>}
        {!loading && error && <p style={{ color: "white" }}>{error}</p>}

        {!loading && !error && urgot && (
          <ChampionPanel
            idPrefix="urgot"
            images={urgot.images}
            imageLabels={urgot.labels}
            description={urgot.description}
            info={urgot.info}
            youtubeUrl={urgot.youtubeUrl}
            youtubeText={urgot.youtubeText}
          />
        )}

        {!loading && !error && sivir && (
          <ChampionPanel
            idPrefix="sivir"
            images={sivir.images}
            imageLabels={sivir.labels}
            description={sivir.description}
            info={sivir.info}
            youtubeUrl={sivir.youtubeUrl}
            youtubeText={sivir.youtubeText}
          />
        )}

        <div className="divbreak"></div>
      </main>

      <footer className="container py-4">
        <div className="row">
          <div className="text-white col-12 col-md text-center">
            <hr />
            <p className="d-block mb-3">
              &copy; 2025 | NM_16 - Morgan Crane & John Hartnett
            </p>
            <p>SE/COM S 319, Fall 2025</p>
          </div>
        </div>
      </footer>
    </div>
  );
}