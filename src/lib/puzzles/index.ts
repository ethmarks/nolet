export interface TestResult {
  passed: boolean;
  msg: string;
}

export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Puzzle {
  /**
   * The name of the level.
   *
   * @example "Array Summing"
   */
  name: string;

  /**
   * The string of JS to inject in the VM that provides the inputs for the
   * player to process.
   *
   * IMPORTANT: Remember to include `const input = ` and **end every statement
   * with a semicolon**.
   *
   * @example
   * ```js
   * const input = [1, 2, 3, 4, 5];
   * ```
   */
  inputString?: string;

  /**
   * The string of JS to use as the initial value. It should pass the `test`
   * function, but it should fail FP linting in as many ways as possible.
   *
   * @example
   * ```js
   * let total = 0;
   * for (const num of input) {
   *   total += total;
   * }
   * return total;
   * ```
   */
  initialCode: string;

  /**
   * The text that describes the level and provides suggestions. Remember to use <p> tags.
   */
  descriptionHTML: string;

  /**
   * The string of JS to display as a solution. It should pass the `test`
   * function and the linting.
   *
   * @example
   * ```js
   * return input.reduce((acc, num) => acc + num, 0);
   * ```
   */
  solution?: string;

  /**
   * A function that inputs the user's code and runs it against a suite of
   * tests to ensure that it works. Make sure to generalize the input to ensure
   * that the user didn't just hardcode the answer.
   */
  test: (userCode: string) => TestResult;

  /**
   * How difficult the puzzle is.
   */
  difficulty: Difficulty;
}

export function slugify(str: string): string {
  return str.toLowerCase().replaceAll(" ", "_").replaceAll("'", "");
}

import { AddOnePuzzle } from "./addOne";
import { ArraySummingPuzzle } from "./arraySumming";
import { CaesarPuzzle } from "./caesar";
import { ConwayPuzzle } from "./conway";
import { HeadcountPuzzle } from "./headcount";
import { ScoreboardPuzzle } from "./scoreboard";
import { UndoBufferPuzzle } from "./undoBuffer";

export const PUZZLES: Puzzle[] = [
  new AddOnePuzzle(),
  new ArraySummingPuzzle(),
  new ScoreboardPuzzle(),
  new CaesarPuzzle(),
  new UndoBufferPuzzle(),
  new HeadcountPuzzle(),
  new ConwayPuzzle(),
] as const;
