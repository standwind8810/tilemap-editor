import { useReducer } from "react";
import { MapView } from "./components/MapView";
import { Palette } from "./components/Palette";
import { createInitialState, editorReducer } from "./lib/editor";
import type { TileId } from "./lib/tilemap";

function App() {
  const [state, dispatch] = useReducer(
    editorReducer,
    undefined,
    createInitialState,
  );

  function paint(x: number, y: number) {
    dispatch({ type: "paint", x, y });
  }

  function select(tile: TileId) {
    dispatch({ type: "select", tile: tile });
  }

  return (
    <div>
      <h1>Tilemap Editor</h1>
      <Palette selectedTile={state.selectedTile} onSelect={select} />
      <MapView map={state.map} onPaint={paint} />
    </div>
  );
}

export default App;
