export enum ModelState {
  Unsolved,
  Pending,
  Waiting,
  Solved,
  NonTerminating,
  Error
}

export interface ModelProps {
  state?: ModelState,
  model?: string,
  parameters?: Map<string, any>,
  solutions?: Map<string, any>,
  error?: string  
}

export class Model {
  private state: ModelState;
  private model: string;
  private parameters: Map<string, any>;
  private solutions: Map<string, any> | undefined;
  private error: string | undefined;

  constructor({ state, model, parameters, solutions, error }: ModelProps) {
    this.state = state ?? ModelState.Unsolved;
    this.model = model ?? "";
    this.parameters = parameters ?? new Map<string, any>();
    this.solutions = solutions;
    this.error = error;
  }

  // getting information from the model

  getState(): ModelState {
    return this.state;
  }

  getModel(): string {
    return this.model;
  }

  getParameters(): Map<string, any> {
    return this.parameters;
  }

  getParametersAsEssence(): string {
    return "";
  }

  getSolutions(): Map<string, any> | undefined {
    return this.solutions;
  }

  getError(): string | undefined {
    return this.error;
  }

  // modifiers

  withState(state: ModelState): Model {
    if (state == ModelState.Solved && this.solutions == undefined) throw new Error("cannot have solved model with no solutions, use withSolutions instead");
    if (state == ModelState.Error && this.error == undefined) throw new Error("cannot have error model with no error, use withError instead");
    
    return new Model({
      state: state,
      model: this.model,
      parameters: this.parameters,
      solutions: this.solutions,
      error: this.error
    });
  }

  withModel(model: string): Model {
    return new Model({
      state: ModelState.Pending,
      model: model,
      parameters: this.parameters,
      solutions: this.solutions,
      error: this.error
    });
  }

  withParameters(parameters: Map<string, any>): Model {
    return new Model({
      state: ModelState.Pending,
      model: this.model,
      parameters: parameters,
      solutions: this.solutions,
      error: this.error
    });
  }

  withSolutions(solutions: Map<string, any>): Model {
    return new Model({
      state: ModelState.Solved,
      model: this.model,
      parameters: this.parameters,
      solutions: solutions,
    });
  }

  withError(error: string): Model {
    return new Model({
      state: ModelState.Error,
      model: this.model,
      parameters: this.parameters,
      error: error
    });
  }
}
