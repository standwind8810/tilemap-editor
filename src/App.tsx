import { createMap, setTile } from "./lib/tilemap";
import { MapView } from "./components/MapView";

function App() {
  const map = setTile(createMap(10, 8), 0, 0, 1);
  return (
    <div>
      <h1>Tilemap Editor</h1>
      <MapView map={map} />
    </div>
  );
}

export default App;
