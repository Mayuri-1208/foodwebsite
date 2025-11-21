import "./SearchBox.css";

export default function SearchBox({ search, setSearch }) {
  return (
    <div className="search-container">
      <i className="fa-solid fa-magnifying-glass search-icon"></i>
      <input
        type="text"
        placeholder="Search recipes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />
    </div>
  );
}
