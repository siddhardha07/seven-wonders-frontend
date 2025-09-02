export interface PlayerData {
  name: string;
  wonder: string;
  coins: number;
  warTokens: WarTokens;
  stagedCards: string[];
  stages: Stages;
  buildings: Buildings;
  bonusResource: string;
}

export interface WarTokens {
  positive: number;
  negative: number;
}

export interface Stages {
  [stage: string]: Stage;
}

export interface Buildings {
  brown: string[];
  grey: string[];
  green: string[];
  yellow: string[];
  blue: string[];
  red: string[];
  purple: string[];
}

export interface Stage {
  cost: ResourceCost[];
  effects: Effect[];
}

export interface ResourceCost {
  type: string;
  count: number;
}

export type Effect =
  | { type: "points"; count: number }
  | { type: "military"; count: number }
  | { type: "extra_scientific_symbol" };

export interface GameData extends PlayerData {
  leftPlayerData: PlayerData;
  rightPlayerData: PlayerData;
  others: PlayerData[];
}

