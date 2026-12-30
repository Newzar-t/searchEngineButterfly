export default function Loading(condition) {
  return (
    <div className="loading-screen">
      <h1>Butterfly Search</h1>
      <div className="loader-container">
        <div className="loader"></div>
        <div className="loader"></div>
        <div className="loader"></div>
      </div>
    </div>
  );
}
