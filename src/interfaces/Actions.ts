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

export type { CardActions, BuildInfo, DiscardInfo, StageInfo };
