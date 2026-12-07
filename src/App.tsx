import { createMap, setTile } from "./lib/tilemap";

function App() {
  const tilemap = createMap(10, 8);
  const tiles = setTile(tilemap, 0, 0, 1).tiles;
  return (
    <div>
      <h1>Tilemap Editor</h1>
      <div>
        {tiles.map((row, y) => (
          <div key={y} className="row">
            {row.map((tile, x) => (
              <div key={x} className={tile === 0 ? "cell" : "cell filled"}>
                {tile}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
