export enum ModelState {
  Unsolved,
  Waiting,
  Solved,
  NonTerminating,
  Error
}

export class Model {
  private state: ModelState;

  private model: string;
  private parameters: string;

  private solutions: object[] | undefined;
  private error: string | undefined;

  constructor(model: string, parameters: string) {
    this.state = ModelState.Unsolved;

    this.model = model;
    this.parameters = parameters.trim() ? parameters : "";
  }

  // accessors

  getState(): ModelState {
    return this.state;
  }

  getModel(): string {
    return this.model;
  }

  getParameterJSONString(): string {
    // conjure-aas expects JSON, so we leave out the parameters for now.
    // We should add support for Essence .param files to conjure-aas
    // instead of parsing them here and converting them to JSON.
    return "{}";
  }

  getParameterEssenceString(): string {
    return this.parameters;
  }

  getSolutionCount(): number | undefined {
    return this.solutions?.length;
  }

  getSolutions(): object[] | undefined {
    return this.solutions;
  }

  getError(): string | undefined {
    if (!this.error) return "";
    return this.error.split("\n").slice(1).join("\n").trimEnd();
  }

  // mutators

  setModel(model: string) {
    this.model = model;
  }

  setState(state: ModelState) {
    this.state = state;
  }

  setSolutions(sols: Map<string, string>[] | undefined) {
    this.solutions = sols;
  }

  setError(error: string | undefined) {
    this.error = error;
    if (error != undefined) {
      this.state = ModelState.Error;
    }
  }
}
