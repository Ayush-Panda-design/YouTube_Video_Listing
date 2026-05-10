import { VideoCard } from "./VideoCard";

export function VideoGrid({ videos }: { videos: any[] }) {
  if (!videos?.length) return <p className="yt-empty">No videos to show.</p>;
  return (
    <div className="yt-grid">
      {videos.map((video, idx) => {
        const key = video?.items?.id ?? video?.id ?? idx;
        return <VideoCard key={key} video={video} />;
      })}
    </div>
  );
}
