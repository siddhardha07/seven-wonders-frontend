interface BuildInfo {
  canBuild: boolean;
  isCardFree: boolean;
}

interface DiscardInfo {
  canDiscard: boolean;
}

interface StageInfo {
  canStage: boolean;
  canBuild: boolean;
  noResources: boolean;
}

interface CardActions {
  name: string;
  build: BuildInfo;
  discard: DiscardInfo;
  stage: StageInfo;
}

interface RandomOffset {
  x: number;
  y: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
}

interface GlobalMousePosition {
  x: number;
  y: number;
}

interface Card3DProps {
  card: CardActions;
  style: React.CSSProperties;
  className: string;
  index: number;
  hoveredIndex: number | null;
  globalMousePosition: GlobalMousePosition | null;
  onMouseEnter: (index: number) => void;
  onMouseLeave: () => void;
  onCardClick?: (
    card: CardActions,
    position: { x: number; y: number },
    index: number
  ) => void;
}

interface CardActionModalProps {
  isOpen: boolean;
  card: CardActions | null;
  position: { x: number; y: number } | null;
  onClose: () => void;
  onAction: (action: "build" | "discard" | "stage", card: CardActions) => void;
}

export type {
  CardActions,
  BuildInfo,
  DiscardInfo,
  StageInfo,
  RandomOffset,
  GlobalMousePosition,
  Card3DProps,
  CardActionModalProps,
};
