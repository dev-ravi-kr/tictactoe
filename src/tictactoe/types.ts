export const PlayerTypes = { HUMAN: "HUMAN", ALGORITHM: "ALGORITHM" } as const;
export type PlayerType = (typeof PlayerTypes)[keyof typeof PlayerTypes];

export interface Player {
  id: string;
  pType: PlayerType;
  requestMove: (
    board: CellValue[],
    mark: CellValue,
    signal: AbortSignal,
  ) => Promise<number>;
}

export const CellValues = {
  EMPTY: "EMPTY",
  CROSS: "CROSS",
  NOT: "NOT",
} as const;
export type CellValue = (typeof CellValues)[keyof typeof CellValues];

export const MatchStatuses = {
  CREATED: "CERATED",
  RUNNING: "RUNNING",
  ENDED: "ENDED",
} as const;

export type MatchStatus = (typeof MatchStatuses)[keyof typeof MatchStatuses];

export const MatchResults = {
  DRAW: "DRAW",
} as const;

export type MatchResult = (typeof MatchResults)[keyof typeof MatchResults];

export interface MatchState {
  turn: PlayerType;
  board: CellValue[];
  status: MatchStatus;
}
