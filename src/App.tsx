import { useState } from "react";
import { MapView } from "./components/MapView";
import { createMap, setTile } from "./lib/tilemap";

function App() {
  const [map, setMap] = useState(() => createMap(10, 8));

  function paint(x: number, y: number) {
    setMap(setTile(map, x, y, 1));
  }
  return (
    <div>
      <h1>Tilemap Editor</h1>
      <MapView map={map} onPaint={paint} />
    </div>
  );
}

export default App;
