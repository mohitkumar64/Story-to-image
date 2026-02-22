import { StoryStateDelta } from "./StoryStateDelta";
import { VisualIntent } from "./VisualIntent";

export interface SceneAnalysisResult {
  stateDelta: StoryStateDelta; 
  visualIntent: VisualIntent;
}