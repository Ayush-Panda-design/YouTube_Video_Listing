const API_URL = (limit: number = 30) =>
  `https://api.freeapi.app/api/v1/public/youtube/videos?limit=${limit}`;

export async function fetchVideos(limit = 30): Promise<any[]> {
  try {
    const res = await fetch(API_URL(limit));
    if (!res.ok) throw new Error(`Request failed with status ${res.status}`);

    const json = await res.json();
    return json?.data?.data ?? [];
  } catch (error) {
    console.error("[fetchVideos] Failed to load videos:", error);
    throw error;
  }
}