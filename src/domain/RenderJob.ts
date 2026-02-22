import { RenderJobStatus } from "./RenderStatus";
import { StoryState } from "./StoryState";

export interface RenderJob {
  jobId : String ;
  id: string;
  stateSnapshot: StoryState;
  status : string;
}