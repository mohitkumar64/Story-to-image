import { StoryState } from "../domain";
import { StoryStateDelta } from "../domain/StoryStateDelta";

export function applyDelta(
  state: StoryState,
  delta: StoryStateDelta
): void {

  // WORLD
  if (delta.world?.location) {
    state.world.location = delta.world.location;
  }

  // CHARACTERS
  if (delta.characters) {
    for (const [id, change] of Object.entries(delta.characters)) {

      // If character doesn't exist → create it
      if (!state.characters[id]) {
       
        state.characters[id] = {
          id,
          name: change.name ?? id,
          appearance: { ...change.appearance },
          status: change.status ? [...change.status] : []
        };
        continue;
      }

      const character = state.characters[id];

      // Merge appearance (do NOT overwrite whole object)
      if (change.appearance) {
        character.appearance = {
          ...character.appearance,
          ...change.appearance
        };
      }

      // Merge status (avoid duplicates)
      if (change.status) {
        const existing = new Set(character.status ?? []);
        for (const s of change.status) {
          existing.add(s);
        }
        character.status = Array.from(existing);
      }
    }
  }
}
