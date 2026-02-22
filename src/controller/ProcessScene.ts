import { Scene } from "../domain";
import { SceneAnalysisResult } from "../domain/SceneAnalysisResult";
import { applyDelta } from "../state/ApplyDelta";
import { analyzeScene } from "../state/AnalyzeScene";
import { StoryState } from "../domain";
import { storeDelta } from "../state/StoreDelte";
import { Enqueue, processQueue } from "./RenderQueue";
import { v4 as uuidv4 } from "uuid";


export async function processScene(scene: Scene, state: StoryState) {
  console.log("process scene....");
 
  
  
  const analysis = await analyzeScene(scene, state);

  console.log(analysis);
  

  // store delta
  storeDelta(scene.id, analysis.stateDelta);

  // mutate state
  applyDelta(state, analysis.stateDelta);
  
  


 if(analysis.visualIntent === 'generate'){
  
    const job = {
      jobId : uuidv4() ,
      id : scene.id ,
      stateSnapshot: state ,
      status : "pending"
    }
   
    
   await  Enqueue(job);
    const url = await processQueue();
    return url;
 };
}
