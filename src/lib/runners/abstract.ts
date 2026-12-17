import type { Model } from "../model";

export interface Runner {
  solve(model: Model, solver?: string, options?: string[]): Promise<void>;
}
