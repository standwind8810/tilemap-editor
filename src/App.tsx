import { useState } from "react";
import { MapView } from "./components/MapView";
import { createMap, setTile } from "./lib/tilemap";
import { Palette } from "./components/Palette";

function App() {
  const [map, setMap] = useState(() => createMap(10, 8));
  const [selectedTile, setSelectedTile] = useState(1);

  function paint(x: number, y: number) {
    setMap(setTile(map, x, y, selectedTile));
  }
  return (
    <div>
      <h1>Tilemap Editor</h1>
      <Palette selectedTile={selectedTile} onSelect={setSelectedTile} />
      <MapView map={map} onPaint={paint} />
    </div>
  );
}

export default App;
