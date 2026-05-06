import { useEffect, useState } from "react";
import "./App.css";
import ShowData from "./components/showData.jsx";
import Pagination from "./components/pagination.jsx";

const baseUrl = "https://api.freeapi.app/api/v1/public/youtube/videos";
const pageItems = 12;

function App() {
  const [videos, setVideos] = useState([]);
  const [status, setStatus] = useState("loading");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loadedImages, setLoadedImages] = useState({});
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchVideos() {
      setStatus("loading");
      const url = `${baseUrl}?page=${currentPage}&limit=${pageItems}`;

      try {
        const response = await fetch(url, {
          method: "GET",
          headers: { accept: "application/json" },
          signal: controller.signal,
        });

        const apiData = await response.json();
        const payload = apiData?.data ?? {};

        setVideos(payload.data ?? []);
        setTotalPages(payload.totalPages ?? 1);
        setLoadedImages({});
        setStatus("success");
        setShowToast(true);
      } catch (err) {
        if (err.name === "AbortError") return;
        setStatus("error");
      }
    }

    fetchVideos();

    return () => controller.abort();
  }, [currentPage]);

  useEffect(() => {
    if (!showToast) return;
    const timer = setTimeout(() => setShowToast(false), 1800);
    return () => clearTimeout(timer);
  }, [showToast]);

  if (status === "loading") {
    return (
      <main className="state-shell">
        <div className="state-card">
          <div className="loader-ring"></div>
          <h2>
            Loading videos...
          </h2>
          <p>Fetching the latest page from your YouTube feed.</p>
        </div>
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className="state-shell">
        <div className="state-card error-state">
          <h2>
            <svg className="state-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 9v4" />
              <path d="M12 17h.01" />
              <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
            </svg>
            Could not load videos
          </h2>
          <p>Please check the API and refresh once.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="eyebrow">YouTube Browser</p>
        <h1 className="app-title">Video Fetching App</h1>
        <p className="page-indicator">
          Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
        </p>
      </header>

      {showToast ? (
        <div className="toast">
          <svg className="toast-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
          Videos loaded successfully
        </div>
      ) : null}

      <ShowData
        videos={videos}
        loadedImages={loadedImages}
        setLoadedImages={setLoadedImages}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </main>
  );
}

export default App;
