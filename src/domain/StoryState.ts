import { Character } from "./Character";

export interface StoryState {
  characters: Record<string, Character>;

  world: {
    location?: string;
    timeOfDay?: string;
    environment?: string;
  };
}
