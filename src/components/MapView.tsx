import type { TileMap } from "../lib/tilemap";

interface MapViewProps {
  map: TileMap;
}

export function MapView({ map }: MapViewProps) {
  const tiles = map.tiles;
  return (
    <div>
      {tiles.map((row, y) => (
        <div key={y} className="row">
          {row.map((tile, x) => (
            <div key={x} className={tile === 0 ? "cell" : "cell filled"}>
              {tile}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
