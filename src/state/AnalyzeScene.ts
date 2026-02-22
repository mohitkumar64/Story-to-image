import { Scene } from "../domain/Scene";
import { SceneAnalysisResult } from "../domain/SceneAnalysisResult";
import { StoryState } from "../domain/StoryState";
import { detectInjuryOrDeath , detectLocationChange , detectNewCharacter } from "../domain/detectFunctions/DetectQuestions";

import { StoryStateDelta } from "../domain/StoryStateDelta";
import { applyDelta } from "./ApplyDelta";
import { extractFactsFromScene } from "../AI/ExtractFromScene";

export async function analyzeScene(
  scene: Scene,
  previousState: Readonly<StoryState>
): Promise<SceneAnalysisResult> {

  const stateDelta: StoryStateDelta = {};

  try {
    const facts = await extractFactsFromScene(scene.text);

    const location = facts.location?.toLowerCase().trim();
    const injury = facts.injury?.toLowerCase().trim();
    const character = facts.character;

    // Location
    if (location && location !== "unknown") {
      stateDelta.world = { location };
    }

    // Character
    if(character != "unknown"){
    
    if (character?.name && character.name !== "unknown") {
      stateDelta.characters = stateDelta.characters ?? {};

      stateDelta.characters[character.name] = {
        
        name: character.name,
        appearance: character.appearance
      };
    }

    // Injury
    // if (
    //   character?.name &&
    //   injury &&
    //   injury !== "unknown"
    // ) {
    //   stateDelta.characters = stateDelta.characters ?? {};

    //   stateDelta.characters[character.name] = {
    //     ...(stateDelta.characters?.[character.name] ?? {}),
    //     injury
    //   };
    // }
  }
    const visualIntent =
      Object.keys(stateDelta).length > 0
        ? "generate"
        : "skip";

    return { stateDelta, visualIntent };

  } catch (error) {
    console.error("analyzeScene failed:", error);
    throw error;
  }
}

