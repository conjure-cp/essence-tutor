import { Model, ModelState } from "../model";
import { Runner } from "./abstract";

export const CONJURE_AAS_DOMAIN = "https://conjure-aas.cs.st-andrews.ac.uk";
export const CONJURE_AAS_APPNAME = "essence-tutor";


const sleep = (period: number) => new Promise(resolve => setTimeout(resolve, period));

export class AASRunner implements Runner {
  public async solve(model: Model, solver?: string, options?: string[]): Promise<Model> {
      const jobId = await this.submit(model, solver ? solver : "kissat", options ? options : []);
      let timeout = 1000;

      let processed = model.withState(ModelState.Waiting);
      while (processed.getState() == ModelState.Waiting) {
        await sleep(timeout);
        processed = await this.poll(processed, jobId);
        timeout *= 2;
      }

      console.log(processed);
      return processed;
  }

  private async submit(model: Model, solver: string, options: string[]): Promise<string> {
    const response = (await fetch(
      `${CONJURE_AAS_DOMAIN}/submit`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          appName: CONJURE_AAS_APPNAME,
          solver: solver,
          model: model.getModel(),
          data: JSON.stringify(model.getParameters()),
          conjureOptions: options
        })
      }
    )).json();

    return (await response).jobid;
  }

  private async poll(model: Model, jobId: string): Promise<Model> {
    const response = (await (await fetch(
      `${CONJURE_AAS_DOMAIN}/get`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          appName: CONJURE_AAS_APPNAME,
          jobid: jobId
        })
      }
    )).json());

    if (response.status.startsWith("terminated")) {
      return model.withError(response.logs.toString());
    } else if (response.status.startsWith("terminated")) {
      return model.withError(response.logs.toString());
    } else if (response.status == "ok") {
      return model.withSolutions(response.solution);
    } else {
      return model.withState(ModelState.Waiting);
    }
  }
}
