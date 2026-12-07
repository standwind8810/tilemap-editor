import { createMap } from "./lib/tilemap";

function App() {
  const tiles = createMap(10, 8).tiles;
  return (
    <div>
      <h1>Tilemap Editor</h1>
      <div>
        {tiles.map((row, y) => (
          <div key={y}>
            {row.map((tile, x) => (
              <div key={x}>{tile}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
