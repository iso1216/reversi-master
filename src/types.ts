/** マスの状態（true: 白石、false: 黒石、"empty": 空き、"pick": 置ける場所） */
export type Cell = boolean | "empty" | "pick";

/** 8×8 の盤面 */
export type BoardState = Cell[][];
