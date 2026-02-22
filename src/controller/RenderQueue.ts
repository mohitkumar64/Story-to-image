import { buildPromptFromState } from "../AI/ExtractFromScene";
import { GenrateImage } from "../api/CallingGenrator";
import { RenderJob, StoryState } from "../domain";

const queue : RenderJob[] = [];
let processing = false;

export async function Enqueue(job : RenderJob){
    queue.push(job);
  

}

export async function processQueue(){

    if(processing) return;

    processing = true;
     while (queue.length > 0) {
      const job = queue.shift()!;
      const url =  await handleRender(job);
      processing = false;
    return url;
  }
}


    async function handleRender(job: RenderJob) {
    job.status = "processing";

    const prompt = await buildPromptFromState(job.stateSnapshot);

    console.log("PROMPT:", prompt);
   const Url =  await GenrateImage(prompt);

    await new Promise(r => setTimeout(r, 2000)); // fake render

    job.status = "completed";
    return Url;
  }





