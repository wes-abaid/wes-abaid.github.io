export type DomainId = 'game' | 'backend' | 'ai';
export type CardId = DomainId | 'overview' | 'about' | 'projects' | 'stack' | 'experience' | 'playground' | 'resume' | 'contact';

interface Placement {
  columns: number;
  rows?: number;
  column?: number;
  row?: number;
  minHeight?: string;
}

export interface CardLayout {
  id: CardId;
  visible?: boolean;
  mobile?: Placement;
  tablet?: Placement;
  desktop?: Placement;
}

// Array order controls reading and keyboard order. Use explicit grid lines only when they preserve that order.
export const bentoLayout = [
  { id: 'overview', tablet: { columns: 6 }, desktop: { columns: 8, minHeight: '22rem' } },
  { id: 'about', tablet: { columns: 6 }, desktop: { columns: 4 } },
  { id: 'game', tablet: { columns: 4 }, desktop: { columns: 4 } },
  { id: 'backend', tablet: { columns: 4 }, desktop: { columns: 4 } },
  { id: 'ai', tablet: { columns: 4 }, desktop: { columns: 4 } },
  { id: 'projects', tablet: { columns: 7 }, desktop: { columns: 8 } },
  { id: 'stack', tablet: { columns: 5 }, desktop: { columns: 4 } },
  { id: 'experience', tablet: { columns: 5 }, desktop: { columns: 5 } },
  { id: 'playground', tablet: { columns: 7 }, desktop: { columns: 7 } },
  { id: 'resume', tablet: { columns: 5 }, desktop: { columns: 5 } },
  { id: 'contact', tablet: { columns: 7 }, desktop: { columns: 7 } },
] satisfies CardLayout[];

export const visibleCards: CardLayout[] = (bentoLayout as CardLayout[]).filter((card) => card.visible !== false);

function gridLine(span: number, start?: number) {
  return start === undefined ? `span ${span}` : `${start} / span ${span}`;
}

function placementStyles(size: string, placement: Placement) {
  return {
    [`--${size}-column`]: gridLine(placement.columns, placement.column),
    [`--${size}-row`]: gridLine(placement.rows ?? 1, placement.row),
    [`--${size}-height`]: placement.minHeight ?? '0rem',
  };
}

export function cardStyles(card: CardLayout) {
  const mobile = card.mobile ?? { columns: 1 };
  const tablet = card.tablet ?? { ...mobile, columns: 12 };

  return {
    ...placementStyles('mobile', mobile),
    ...placementStyles('tablet', tablet),
    ...placementStyles('desktop', card.desktop ?? tablet),
  };
}
