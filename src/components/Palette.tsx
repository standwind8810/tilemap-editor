import { TILE_COLORS } from "../lib/tiles";

interface PaletteProps {
  selectedTile: number;
  onSelect: (tile: number) => void;
}

export function Palette({ selectedTile, onSelect }: PaletteProps) {
  const tiles = [0, 1, 2, 3];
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
