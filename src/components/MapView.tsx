import { useState } from "react";
import { createMap, setTile } from "../lib/tilemap";

interface MapViewProps {
  width: number;
  height: number;
}

export function MapView({ width, height }: MapViewProps) {
  const [map, setMap] = useState(() => createMap(width, height));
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
                setMap(setTile(map, x, y, 1));
                setIsPressing(true);
              }}
              onMouseEnter={() => {
                if (isPressing) {
                  setMap(setTile(map, x, y, 1));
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
