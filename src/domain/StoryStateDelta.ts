import { Character } from "./Character";

export interface StoryStateDelta {
  characters?: {
    [characterId: string]: {
      name : string
      appearance?: Partial<Character["appearance"]>;
      status?: string[];
    };
  };

  world?: {
    location?: string;
    timeOfDay?: string;
    environment?: string;
  };
}
