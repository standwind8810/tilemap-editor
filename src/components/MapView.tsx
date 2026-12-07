import { useState } from "react";
import type { TileMap } from "../lib/tilemap";

interface MapViewProps {
  map: TileMap;
  onPaint: (x: number, y: number) => void;
}

export function MapView({ map, onPaint }: MapViewProps) {
  const [isPressing, setIsPressing] = useState(false);

  return (
    <div
      onMouseUp={() => setIsPressing(false)}
      onMouseLeave={() => setIsPressing(false)}
    >
      {map.tiles.map((row, y) => (
        <div key={y} className="row">
          {row.map((tile, x) => (
            <div
              key={x}
              className={tile === 0 ? "cell" : "cell filled"}
              onMouseDown={() => {
                setIsPressing(true);
                onPaint(x, y);
              }}
              onMouseEnter={() => {
                if (isPressing) {
                  onPaint(x, y);
                }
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
