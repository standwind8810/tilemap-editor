import { TILE_COLORS } from "../lib/tiles";

interface PaletteProps {
  selectedTile: number;
  onSelect: (tile: number) => void;
  tileCount: number;
}

export function Palette({ selectedTile, onSelect, tileCount }: PaletteProps) {
  const tiles = Array.from({ length: tileCount }, (_, i) => i);
  return (
    <div>
      {tiles.map((tile) => (
        <button
          type="button"
          key={tile}
          onClick={() => onSelect(tile)}
          className={
            tile === selectedTile ? "palette-button selected" : "palette-button"
          }
          style={{ background: TILE_COLORS[tile] }}
        >
          {tile}
        </button>
      ))}
    </div>
  );
}
