function formatViews(count) {
  const num = Number(count || 0);
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M views`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K views`;
  return `${num} views`;
}

function formatDate(iso) {
  if (!iso) return "Unknown date";
  return new Date(iso).toLocaleDateString();
}

function getThumb(snippet) {
  return (
    snippet?.thumbnails?.maxres?.url ||
    snippet?.thumbnails?.standard?.url ||
    snippet?.thumbnails?.high?.url ||
    snippet?.thumbnails?.medium?.url ||
    snippet?.thumbnails?.default?.url ||
    ""
  );
}

export default function ShowData({ videos, loadedImages, setLoadedImages }) {
  return (
    <section className="video-grid">
      {videos.map((entry, index) => {
        const item = entry?.items ?? {};
        const snippet = item?.snippet ?? {};
        const stats = item?.statistics ?? {};
        const videoId = item?.id;
        const thumb = getThumb(snippet);
        const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;

        return (
          <article className="video-card" key={`${videoId}-${index}`} style={{ animationDelay: `${index * 0.05}s` }}>
            <a className="thumb-wrap" href={youtubeUrl} target="_blank" rel="noreferrer">
              {!loadedImages[videoId] ? <div className="image-skeleton" /> : null}
              <img
                src={thumb}
                alt={snippet?.title || "Video thumbnail"}
                className={`thumb ${loadedImages[videoId] ? "is-loaded" : ""}`}
                onLoad={() => setLoadedImages((prev) => ({ ...prev, [videoId]: true }))}
                onError={() => setLoadedImages((prev) => ({ ...prev, [videoId]: true }))}
              />
              <span className="play-pill">
                <svg className="mini-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7-11-7z" /></svg>
                Watch
              </span>
            </a>

            <div className="video-body">
              <h2 className="video-title">
                <a href={youtubeUrl} target="_blank" rel="noreferrer">
                  {snippet?.title || "Untitled Video"}
                </a>
              </h2>

              <p className="channel-name">{snippet?.channelTitle || "Unknown channel"}</p>

              <div className="meta-row">
                <span><svg className="mini-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" /></svg>{formatViews(stats?.viewCount)}</span>
                <span><svg className="mini-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10v10H3V10h4z" /><path d="M14 4l-1 6h5a2 2 0 0 1 2 2l-1 6a2 2 0 0 1-2 2H9V10l3-6h2z" /></svg>{stats?.likeCount || 0} likes</span>
                <span><svg className="mini-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>{stats?.commentCount || 0} comments</span>
              </div>

              <p className="video-date">Published: {formatDate(snippet?.publishedAt)}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
