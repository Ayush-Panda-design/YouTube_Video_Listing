export function VideoCard({ video }: { video: any }) {
  const item = video?.items ?? video;
  const snippet = item?.snippet ?? {};
  const thumbnail =
    snippet?.thumbnails?.maxres?.url ??
    snippet?.thumbnails?.high?.url ??
    snippet?.thumbnails?.medium?.url ??
    snippet?.thumbnails?.default?.url ??
    "";
  const title = snippet?.title ?? "Untitled video";
  const channel = snippet?.channelTitle ?? "Unknown channel";
  const videoId = item?.id ?? snippet?.resourceId?.videoId;
  const href = videoId ? `https://www.youtube.com/watch?v=${videoId}` : "#";

  return (
    <a className="yt-card" href={href} target="_blank" rel="noopener noreferrer">
      <div className="yt-card__thumb-wrap">
        {thumbnail ? (
          <img className="yt-card__thumb" src={thumbnail} alt={title} loading="lazy" />
        ) : (
          <div className="yt-card__thumb yt-card__thumb--placeholder" />
        )}
      </div>
      <div className="yt-card__meta">
        <h3 className="yt-card__title">{title}</h3>
        <p className="yt-card__channel">{channel}</p>
      </div>
    </a>
  );
}
