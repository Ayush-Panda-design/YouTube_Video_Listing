import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { VideoGrid } from "./components/VideoGrid";
import { fetchVideos } from "./api/videos";
import "./App.css";

export function App() {
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const items = await fetchVideos();
        if (active) setVideos(items);
      } catch (err) {
        console.error("[App] Failed to load videos:", err);
        if (active) setError("Could not load videos. Please try again later.");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  return (
    <div className="yt-app">
      <Navbar />
      <main className="yt-main">
        {loading && <p className="yt-status">Loading videos…</p>}
        {error && !loading && <p className="yt-status yt-status--error">{error}</p>}
        {!loading && !error && <VideoGrid videos={videos} />}
      </main>
    </div>
  );
}
