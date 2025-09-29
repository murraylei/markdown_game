
export enum GameMode {
  TRY = 'Try',
  GAME = 'Game',
}

export interface WeekData {
  week: number;
  price: number;
  demand: number;
  sales: number;
  revenue: number;
  inventory: number;
}
