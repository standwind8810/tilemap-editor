import { createMap } from "./lib/tilemap";

function App() {
  const tilemap = createMap(10, 8);
  const tilemap0 = tilemap.tiles[0] ?? [];
  return (
    <div>
      <h1>Tilemap Editor</h1>
      <div>
        {tilemap0.map((n, i) => (
          <div key={i}>{n}</div>
        ))}
      </div>
    </div>
  );
}

export default App;
