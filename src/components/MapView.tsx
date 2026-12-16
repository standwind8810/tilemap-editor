import { useState } from "react";
import type { TileMap } from "../lib/tilemap";

interface MapViewProps {
  map: TileMap;
  onPaint: (x: number, y: number) => void;
  onStartStroke: () => void;
  cellSize: number;
  onEnlarge: () => void;
  onShrink: () => void;
}

export function MapView({
  map,
  onPaint,
  onStartStroke,
  cellSize,
  onEnlarge,
  onShrink,
}: MapViewProps) {
  const [isPressing, setIsPressing] = useState(false);

  return (
    <div
      onMouseUp={() => setIsPressing(false)}
      onMouseLeave={() => setIsPressing(false)}
      onWheel={(event) => {
        if (event.deltaY < 0) {
          onEnlarge();
        }
        if (event.deltaY > 0) {
          onShrink();
        }
      }}
    >
      {map.tiles.map((row, y) => (
        <div key={y} className="row">
          {row.map((tile, x) => (
            <div
              key={x}
              className={`cell tile-${tile}`}
              onMouseDown={() => {
                setIsPressing(true);
                onStartStroke();
                onPaint(x, y);
              }}
              onMouseEnter={() => {
                if (isPressing) {
                  onPaint(x, y);
                }
              }}
              style={{ width: cellSize, height: cellSize }}
            >
              {tile}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
