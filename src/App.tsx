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

  function startStroke() {
    dispatch({ type: "startStroke" });
  }

  function paint(x: number, y: number) {
    dispatch({ type: "paint", x, y });
  }

  function select(tile: TileId) {
    dispatch({ type: "select", tile });
  }

  function undo() {
    dispatch({ type: "undo" });
  }

  function redo() {
    dispatch({ type: "redo" });
  }

  function save() {
    const text = JSON.stringify(state.map);
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "tilemap.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <h1>Tilemap Editor</h1>
      <Palette selectedTile={state.selectedTile} onSelect={select} />
      <button type="button" onClick={undo} disabled={state.past.length === 0}>
        元に戻す
      </button>
      <button type="button" onClick={redo} disabled={state.future.length === 0}>
        やり直す
      </button>
      <button type="button" onClick={save}>
        保存
      </button>
      <MapView map={state.map} onPaint={paint} onStartStroke={startStroke} />
    </div>
  );
}

export default App;
