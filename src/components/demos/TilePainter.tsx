import { animate } from 'motion/mini';
import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';

interface Props {
  initial: boolean[];
  columns: number;
}

export default function TilePainter({ initial, columns }: Props) {
  const [tiles, setTiles] = useState(initial);
  const [focusIndex, setFocusIndex] = useState(0);
  const grid = useRef<HTMLDivElement>(null);
  const filled = tiles.filter(Boolean).length;

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const column = index % columns;
    const rowStart = index - column;
    let next = index;

    switch (event.key) {
      case 'ArrowLeft': next = column === 0 ? index : index - 1; break;
      case 'ArrowRight': next = column === columns - 1 ? index : index + 1; break;
      case 'ArrowUp': next = index - columns; break;
      case 'ArrowDown': next = index + columns; break;
      case 'Home': next = rowStart; break;
      case 'End': next = Math.min(rowStart + columns - 1, tiles.length - 1); break;
      default: return;
    }

    event.preventDefault();
    if (next >= 0 && next < tiles.length) {
      grid.current?.querySelectorAll('button')[next]?.focus();
    }
  }

  function toggle(index: number, button: HTMLButtonElement) {
    setTiles((current) => current.map((selected, tileIndex) => tileIndex === index ? !selected : selected));

    const marker = button.querySelector('span');
    if (!tiles[index] && marker && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      animate(marker, { transform: ['scale(0.5)', 'scale(1)'] }, { duration: 0.16 });
    }
  }

  return (
    <div className="tile-painter">
      <div
        ref={grid}
        className="tile-grid"
        role="group"
        aria-label="Tile painter. Use arrow keys to move and Space to toggle a tile."
        style={{ '--tile-columns': columns } as CSSProperties}
      >
        {tiles.map((active, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Row ${Math.floor(index / columns) + 1}, column ${index % columns + 1}`}
            aria-pressed={active}
            tabIndex={focusIndex === index ? 0 : -1}
            onFocus={() => setFocusIndex(index)}
            onKeyDown={(event) => moveFocus(event, index)}
            onClick={(event) => toggle(index, event.currentTarget)}
          >
            <span aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="tile-controls flex flex-wrap items-center justify-between gap-2">
        <span role="status">{filled} {filled === 1 ? 'tile' : 'tiles'} filled</span>
        <button type="button" className="text-link" onClick={() => setTiles(tiles.map(() => false))}>Clear</button>
        <button type="button" className="text-link" onClick={() => setTiles(initial)}>Reset</button>
      </div>
    </div>
  );
}
