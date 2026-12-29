export type DomainId = 'game' | 'backend' | 'ai';
export type CardId = DomainId | 'overview' | 'about' | 'projects' | 'stack' | 'experience' | 'benefits' | 'specialties' | 'resume' | 'contact';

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
  { id: 'about', tablet: { columns: 7 }, desktop: { columns: 5 } },
  { id: 'overview', tablet: { columns: 5 }, desktop: { columns: 3 } },
  {
    id: 'projects',
    tablet: { columns: 7, rows: 3, minHeight: '30rem' },
    desktop: { columns: 4, rows: 4, minHeight: '19rem' },
  },
  {
    id: 'experience',
    tablet: { columns: 5, rows: 3, minHeight: '30rem' },
    desktop: { columns: 4, rows: 3, minHeight: '28rem' },
  },
  { id: 'benefits', tablet: { columns: 6 }, desktop: { columns: 4 } },
  { id: 'game', visible: false, tablet: { columns: 6 }, desktop: { columns: 4 } },
  { id: 'stack', tablet: { columns: 6 }, desktop: { columns: 4, rows: 2 } },
  { id: 'resume', visible: false, tablet: { columns: 6 }, desktop: { columns: 4 } },
  { id: 'backend', visible: false, tablet: { columns: 6 }, desktop: { columns: 4 } },
  { id: 'ai', visible: false, tablet: { columns: 4 }, desktop: { columns: 4 } },
  { id: 'contact', visible: false, tablet: { columns: 5 }, desktop: { columns: 4 } },
  { id: 'specialties', tablet: { columns: 12 }, desktop: { columns: 12 } },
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
