import { Model } from "../model";
import { AASRunner } from "./aas";
import { WASMRunner } from "./wasm";

export enum RunnerType {
  Local = "local",
  Remote = "remote"
}

export const DEFAULT_RUNNER_TYPE: RunnerType = RunnerType.Local;

let runner: Runner | undefined = undefined;

export abstract class Runner {
  public static setInstance(type: RunnerType) {
    switch (type) {
      case RunnerType.Local:
        runner = new WASMRunner();
        break;
      case RunnerType.Remote:
        runner = new AASRunner();
        break;
      default:
        throw new Error("invalid type given");
    }
  }

  public static getInstance(): Runner | undefined {
    return runner;
  }

  // solve method for the class, will run solve on the current runner
  public static async solve(model: Model, solver?: string, options?: string[]): Promise<Model> {
    if (!Runner.getInstance()) Runner.setInstance(DEFAULT_RUNNER_TYPE);
    return await (Runner.getInstance())!.solve(model, solver, options);
  }

  // abstract solve method, should be implemented on children
  public async solve(model: Model, solver?: string, options?: string[]): Promise<Model> {
    throw new Error("cannot solve on abstract runner");
  }
}
