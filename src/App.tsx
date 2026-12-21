import { useReducer, useState, type ChangeEvent } from "react";
import { parseMap } from "./lib/mapFile";
import { MapView } from "./components/MapView";
import { Palette } from "./components/Palette";
import { createInitialState, editorReducer } from "./lib/editor";
import type { TileId } from "./lib/tilemap";
import {
  DEFAULT_CELL_SIZE,
  MAX_CELL_SIZE,
  MIN_CELL_SIZE,
  zoomIn,
  zoomOut,
} from "./lib/zoom";
import { TILE_COLORS } from "./lib/tiles";

function App() {
  const [state, dispatch] = useReducer(
    editorReducer,
    undefined,
    createInitialState,
  );

  const [cellSize, setCellSize] = useState(DEFAULT_CELL_SIZE);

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

  function addType() {
    dispatch({ type: "addTileType" });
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

  async function loadFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file === undefined) {
      return;
    }
    const text = await file.text();
    const result = parseMap(text);
    if (result === null) {
      alert("読み込めませんでした");
      return;
    }
    dispatch({ type: "load", map: result });
  }

  function enlarge() {
    setCellSize(zoomIn(cellSize));
  }

  function shrink() {
    setCellSize(zoomOut(cellSize));
  }

  return (
    <div>
      <h1>Tilemap Editor</h1>
      <Palette
        selectedTile={state.selectedTile}
        onSelect={select}
        tileCount={state.tileCount}
      />
      <button
        type="button"
        onClick={addType}
        disabled={state.tileCount === TILE_COLORS.length}
      >
        種類を追加
      </button>
      <button type="button" onClick={undo} disabled={state.past.length === 0}>
        元に戻す
      </button>
      <button type="button" onClick={redo} disabled={state.future.length === 0}>
        やり直す
      </button>
      <button type="button" onClick={save}>
        保存
      </button>
      <label>
        読み込む
        <input
          type="file"
          accept=".json,application/json"
          onChange={loadFile}
        />
      </label>
      <button
        type="button"
        onClick={enlarge}
        disabled={cellSize === MAX_CELL_SIZE}
      >
        拡大
      </button>
      <button
        type="button"
        onClick={shrink}
        disabled={cellSize === MIN_CELL_SIZE}
      >
        縮小
      </button>
      <MapView
        map={state.map}
        onPaint={paint}
        onStartStroke={startStroke}
        cellSize={cellSize}
        onEnlarge={enlarge}
        onShrink={shrink}
      />
    </div>
  );
}

export default App;
