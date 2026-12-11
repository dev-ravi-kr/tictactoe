export const Players = { HUMAN: "HUMAN", ALGORITHM: "ALGORITHM" } as const;
export type Player = (typeof Players)[keyof typeof Players];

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
  turn: Player;
  board: CellValue[];
  status: MatchStatus;
}
