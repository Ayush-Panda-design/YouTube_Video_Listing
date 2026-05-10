export function Navbar() {
  return (
    <header className="yt-navbar">
      <div className="yt-navbar__brand">
        <span className="yt-navbar__logo">▶</span>
        <h1 className="yt-navbar__title">YouTube</h1>
      </div>
      <input
        className="yt-navbar__search"
        type="text"
        placeholder="Search"
        aria-label="Search videos"
      />
    </header>
  );
}
