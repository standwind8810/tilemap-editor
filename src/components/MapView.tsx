import { useRef, useState } from "react";
import type { TileMap } from "../lib/tilemap";
import { WHEEL_THRESHOLD } from "../lib/zoom";
import { TILE_COLORS } from "../lib/tiles";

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
  const wheelTotal = useRef(0);

  return (
    <div
      onMouseUp={() => setIsPressing(false)}
      onMouseLeave={() => setIsPressing(false)}
      onWheel={(event) => {
        wheelTotal.current += event.deltaY;
        if (wheelTotal.current <= -WHEEL_THRESHOLD) {
          onEnlarge();
          wheelTotal.current = 0;
        } else if (wheelTotal.current >= WHEEL_THRESHOLD) {
          onShrink();
          wheelTotal.current = 0;
        }
      }}
    >
      {map.tiles.map((row, y) => (
        <div key={y} className="row">
          {row.map((tile, x) => (
            <div
              key={x}
              className="cell"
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
              style={{
                width: cellSize,
                height: cellSize,
                background: TILE_COLORS[tile],
              }}
            >
              {tile}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
