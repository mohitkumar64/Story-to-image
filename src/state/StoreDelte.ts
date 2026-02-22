import { StoryStateDelta } from "../domain/StoryStateDelta";

const sceneDeltas: Record<string, StoryStateDelta> = {};

export function storeDelta(
  sceneId: string,
  delta: StoryStateDelta
): void {
  sceneDeltas[sceneId] = delta;
}

export function getDelta(
  sceneId: string
): StoryStateDelta | undefined {
  return sceneDeltas[sceneId];
}

export function getAllDeltas(): StoryStateDelta[] {
  return Object.values(sceneDeltas);
}
